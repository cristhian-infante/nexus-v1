<?php

use App\Models\Empresa;

test('todos los logos configurados existen en public/images/logos', function () {
    foreach (Empresa::LOGOS as $abreviatura => $archivo) {
        expect(public_path("images/logos/{$archivo}"))
            ->toBeFile("Falta el logo de {$abreviatura}: public/images/logos/{$archivo}");
    }
});

test('el logo del sidebar es una URL relativa a public y el archivo existe', function () {
    $logo = config('empresa.logo-path');

    // AppLogo lo usa como `/${logo}`: si empezara con "public/" la URL sería /public/... (404)
    expect($logo)->not->toStartWith('public/')
        ->and(public_path($logo))->toBeFile();
});

test('logo_url apunta a public/images/logos y es null si la empresa no tiene logo', function () {
    expect(new Empresa(['abreviatura' => 'OSF'])->logo_url)->toBe('/images/logos/osf.svg')
        ->and(new Empresa(['abreviatura' => 'SIN-LOGO'])->logo_url)->toBeNull();
});
