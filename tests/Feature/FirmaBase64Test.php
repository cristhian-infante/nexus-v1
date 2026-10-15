<?php

use App\Services\Inventario\FirmasUsuarios\FirmaUsuarioService;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\ValidationException;

beforeEach(fn () => Storage::fake('uploads'));

function guardarFirma(string $base64): string
{
    return (fn () => $this->guardarImagen($base64, 'Ana Paz'))->call(app(FirmaUsuarioService::class));
}

test('guarda la firma cuando el base64 es una imagen', function () {
    $png = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==';

    $ruta = guardarFirma($png);

    Storage::disk('uploads')->assertExists($ruta);
});

test('rechaza un base64 inválido o que no es una imagen', function (string $base64) {
    expect(fn () => guardarFirma($base64))->toThrow(ValidationException::class);
})->with([
    'base64 inválido' => ['%%%no-es-base64%%%'],
    'texto, no imagen' => [base64_encode('<script>alert(1)</script>')],
]);
