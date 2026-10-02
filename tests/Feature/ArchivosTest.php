<?php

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
    $this->get('/uploads/firmas/firma.png')->assertOk();

    $this->get('/uploads/../privado/tickets/1/captura.png')->assertNotFound();
    $this->get('/uploads/privado/tickets/1/captura.png')->assertNotFound();
    $this->get('/uploads/tickets/1/captura.png')->assertNotFound();
});
