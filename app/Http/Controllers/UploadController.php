<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class UploadController extends Controller
{
    public function show($path)
    {
        // Construir la ruta completa
        $fullPath = 'C:/xampp/htdocs/nexus-uploads/' . $path;
        
        // Verificar que el archivo existe
        if (!file_exists($fullPath)) {
            abort(404, 'Archivo no encontrado');
        }
        
        // Determinar el tipo MIME
        $mimeType = mime_content_type($fullPath) ?: 'application/octet-stream';
        
        // Devolver el archivo
        return response()->file($fullPath, [
            'Content-Type' => $mimeType,
            'Cache-Control' => 'public, max-age=86400',
        ]);
    }
}
