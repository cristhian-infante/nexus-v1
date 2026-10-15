<?php

use App\Models\User;
use Illuminate\Support\Facades\File;

beforeEach(function () {
    $this->general = storage_path('framework/testing/archivos-'.uniqid());
    File::ensureDirectoryExists("{$this->general}/publico/firmas");
    File::ensureDirectoryExists("{$this->general}/privado/tickets/1");
    File::put("{$this->general}/publico/firmas/firma.png", 'png');
    File::put("{$this->general}/privado/tickets/1/captura.png", 'secreto');

    config([
        'filesystems.disks.uploads.root' => "{$this->general}/publico",
        'filesystems.disks.uploads_privados.root' => "{$this->general}/privado",
    ]);
});

afterEach(fn () => File::deleteDirectory($this->general));

test('/uploads sirve los archivos públicos y no llega a la carpeta privada', function () {
    $this->actingAs(User::factory()->create());

    $this->get('/uploads/firmas/firma.png')->assertOk();

    $this->get('/uploads/../privado/tickets/1/captura.png')->assertNotFound();
    $this->get('/uploads/privado/tickets/1/captura.png')->assertNotFound();
    $this->get('/uploads/tickets/1/captura.png')->assertNotFound();
});

test('/uploads exige sesión: sin login no se ven firmas ni evidencias', function () {
    $this->get('/uploads/firmas/firma.png')->assertRedirect(route('login'));
});

test('/uploads descarga en vez de mostrar lo que no es imagen ni PDF', function () {
    File::put("{$this->general}/publico/firmas/pagina.html", '<script>alert(1)</script>');
    $this->actingAs(User::factory()->create());

    $respuesta = $this->get('/uploads/firmas/pagina.html')->assertOk();

    expect($respuesta->headers->get('Content-Type'))->toBe('application/octet-stream')
        ->and($respuesta->headers->get('Content-Disposition'))->toStartWith('attachment')
        ->and($respuesta->headers->get('X-Content-Type-Options'))->toBe('nosniff');
});
