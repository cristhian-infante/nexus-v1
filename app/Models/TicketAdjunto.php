<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * Archivo guardado en el disco privado "local": solo se descarga por TicketController::descargarAdjunto,
 * que valida que el usuario pueda ver el ticket (y la nota interna, si el adjunto viene en una).
 *
 * @property int $id
 * @property int $ticket_id
 * @property int|null $comentario_id
 * @property int $subido_por
 * @property string $ruta
 * @property string $nombre_original
 * @property string|null $mime
 * @property int $tamano
 */
class TicketAdjunto extends Model
{
    /** Privado y fuera del proyecto (UPLOADS_PRIVADOS_PATH): no se publica en /uploads */
    public const DISCO = 'uploads_privados';

    public const EXTENSIONES = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'pdf', 'doc', 'docx', 'xls', 'xlsx', 'csv', 'txt'];

    /** Tamaño máximo por archivo, en KB (regla "max" de Laravel). */
    public const MAX_KB = 10240;

    public const MAX_ARCHIVOS = 5;

    protected $table = 'ticket_adjuntos';

    protected $fillable = ['ticket_id', 'comentario_id', 'subido_por', 'ruta', 'nombre_original', 'mime', 'tamano'];

    protected $hidden = ['ruta'];

    protected function casts(): array
    {
        return ['tamano' => 'integer'];
    }

    public function ticket(): BelongsTo
    {
        return $this->belongsTo(Ticket::class);
    }

    public function comentario(): BelongsTo
    {
        return $this->belongsTo(TicketComentario::class, 'comentario_id');
    }

    public function autor(): BelongsTo
    {
        return $this->belongsTo(User::class, 'subido_por');
    }
}
