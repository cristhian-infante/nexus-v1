<?php

namespace App\Mail;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Symfony\Component\Mailer\SentMessage;
use Symfony\Component\Mailer\Transport\AbstractTransport;
use Symfony\Component\Mime\Address;
use Symfony\Component\Mime\MessageConverter;

/**
 * Envía correo con Microsoft Graph (`sendMail`, permiso de aplicación Mail.Send).
 *
 * Es la alternativa a SMTP AUTH de Office 365, que Microsoft está deshabilitando. Reutiliza el
 * registro de app de Entra del login (o uno propio, ver services.graph_mail), pero con un permiso de
 * APLICACIÓN consentido por un admin. Envía DESDE el buzón `GRAPH_MAIL_SENDER`, que necesita licencia
 * de Exchange. Se activa con MAIL_MAILER=graph.
 */
class GraphTransport extends AbstractTransport
{
    private const URL_TOKEN = 'https://login.microsoftonline.com/%s/oauth2/v2.0/token';

    private const URL_ENVIO = 'https://graph.microsoft.com/v1.0/users/%s/sendMail';

    /**
     * @param  array{sender: string|null, client_id: string|null, client_secret: string|null, tenant: string|null}  $config
     */
    public function __construct(private array $config)
    {
        parent::__construct();
    }

    protected function doSend(SentMessage $message): void
    {
        $correo = MessageConverter::toEmail($message->getOriginalMessage());
        $remitente = $this->config['sender'] ?: throw new \RuntimeException('GRAPH_MAIL_SENDER no está configurado.');

        $destinatarios = fn (array $direcciones) => array_map(
            fn (Address $d) => ['emailAddress' => array_filter(['address' => $d->getAddress(), 'name' => $d->getName()])],
            $direcciones,
        );

        $html = $correo->getHtmlBody();

        Http::withToken($this->token())
            ->timeout(15)
            ->post(sprintf(self::URL_ENVIO, rawurlencode($remitente)), [
                'message' => array_filter([
                    'subject' => $correo->getSubject(),
                    'body' => [
                        'contentType' => $html ? 'HTML' : 'Text',
                        'content' => (string) ($html ?: $correo->getTextBody()),
                    ],
                    'toRecipients' => $destinatarios($correo->getTo()),
                    'ccRecipients' => $destinatarios($correo->getCc()),
                    'bccRecipients' => $destinatarios($correo->getBcc()),
                    'replyTo' => $destinatarios($correo->getReplyTo()),
                ]),
                'saveToSentItems' => false,
            ])
            ->throw();
    }

    /** Token de aplicación, cacheado hasta un minuto antes de vencer. */
    private function token(): string
    {
        $clave = 'graph_mail_token_'.md5((string) $this->config['client_id']);

        if ($token = Cache::get($clave)) {
            return $token;
        }

        $respuesta = Http::asForm()
            ->timeout(15)
            ->post(sprintf(self::URL_TOKEN, $this->config['tenant']), [
                'client_id' => $this->config['client_id'],
                'client_secret' => $this->config['client_secret'],
                'scope' => 'https://graph.microsoft.com/.default',
                'grant_type' => 'client_credentials',
            ])
            ->throw()
            ->json();

        Cache::put($clave, $respuesta['access_token'], max(60, (int) $respuesta['expires_in'] - 60));

        return $respuesta['access_token'];
    }

    public function __toString(): string
    {
        return 'graph';
    }
}
