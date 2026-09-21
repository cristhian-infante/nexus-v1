<?php

namespace App\Http\Controllers\Inventario;

use App\Http\Controllers\Controller;
use App\Models\Evidencia;
use App\Models\Equipo;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;
use App\Models\Asignacion;

class EvidenciaController extends Controller
{
    /**
     * Eventos que se ligan a una asignación activa.
     * Los demás solo se ligan al equipo.
     */
    private const EVENTOS_CON_ASIGNACION = ['ENTREGA', 'DEVOLUCION'];

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'equipo_id' => 'required|integer|exists:equipos,id',
            'evidencias' => 'required|array|min:1',
            'evidencias.*.file' => 'required|file|image|max:10240',
            'evidencias.*.categoria' => 'required|in:FRONTAL,TRASERA,LATERAL,TECLADO,PANTALLA,NUMERO_SERIE,DEFECTO,OTRO',
            'evidencias.*.tipo_evento' => 'required|in:REGISTRO_INICIAL,ENTREGA,DEVOLUCION,MANTENIMIENTO,BAJA,INSPECCION',
            'evidencias.*.notas' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return redirect()->back()
                ->withErrors($validator)
                ->withInput();
        }

        try {
            DB::beginTransaction();

            $equipo = Equipo::findOrFail($request->equipo_id);

            // ✅ Obtener la asignación activa UNA VEZ (optimización)
            $asignacionActiva = $this->obtenerAsignacionActiva($equipo);

            foreach ($request->evidencias as $evidenciaData) {
                $file = $evidenciaData['file'];
                $categoria = $evidenciaData['categoria'];
                $tipo_evento = $evidenciaData['tipo_evento'];
                $notas = $evidenciaData['notas'] ?? null;

                // ✅ Auto-resolver asignacion_id según tipo_evento
                $asignacionId = $this->resolverAsignacionId($tipo_evento, $asignacionActiva);

                $year = date('Y');
                $filename = $equipo->etiqueta . '_' . $tipo_evento . '_' . Str::uuid() . '.' . $file->getClientOriginalExtension();
                $path = "evidencias/equipos/{$year}/{$equipo->etiqueta}/{$tipo_evento}/{$filename}";

                Storage::disk('uploads')->put($path, file_get_contents($file));

                Evidencia::create([
                    'equipo_id' => $equipo->id,
                    'asignacion_id' => $asignacionId,        // ✅ Auto-resuelto
                    'solicitud_infra_id' => null,
                    'tipo_evento' => $tipo_evento,
                    'categoria' => $categoria,
                    'disco' => 'uploads',
                    'ruta_archivo' => $path,
                    'nombre_original' => $file->getClientOriginalName(),
                    'mime_type' => $file->getMimeType(),
                    'tamano_bytes' => $file->getSize(),
                    'hash_sha256' => hash_file('sha256', $file->getRealPath()),
                    'notas' => $notas,
                    'creado_por' => auth()->id(),
                    'actualizado_por' => auth()->id(),
                ]);
            }

            DB::commit();

            return redirect()->back()->with('success', 'Evidencias subidas exitosamente');

        } catch (\Exception $e) {
            DB::rollBack();
            \Log::error('Error al subir evidencias: ' . $e->getMessage());

            return redirect()->back()
                ->with('error', 'Error al subir las evidencias: ' . $e->getMessage());
        }
    }

    public function getByEquipo($equipoId)
    {
        $evidencias = Evidencia::where('equipo_id', $equipoId)
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($evidencias);
    }

    public function destroy($id)
    {
        try {
            DB::beginTransaction();

            $evidencia = Evidencia::findOrFail($id);

            if ($evidencia->ruta_archivo && Storage::disk('uploads')->exists($evidencia->ruta_archivo)) {
                Storage::disk('uploads')->delete($evidencia->ruta_archivo);
            }

            $evidencia->eliminado_por = auth()->id();
            $evidencia->save();
            $evidencia->delete();

            DB::commit();

            return redirect()->back()->with('success', 'Evidencia eliminada exitosamente');

        } catch (\Exception $e) {
            DB::rollBack();
            \Log::error('Error al eliminar evidencia: ' . $e->getMessage());

            return redirect()->back()->with('error', 'Error al eliminar la evidencia: ' . $e->getMessage());
        }
    }

    /**
     * Obtiene la asignación activa (sin devolución) del equipo.
     */
    private function obtenerAsignacionActiva(Equipo $equipo): ?Asignacion
    {
        return Asignacion::where('equipo_id', $equipo->id)
            ->whereNull('fecha_devolucion')
            ->first();
    }

    /**
     * Resuelve el asignacion_id según el tipo de evento.
     *
     * - ENTREGA, DEVOLUCION → la asignación activa (si existe)
     * - Otros eventos → null (pertenecen solo al equipo)
     */
    private function resolverAsignacionId(string $tipoEvento, ?Asignacion $asignacionActiva): ?int
    {
        if (!in_array($tipoEvento, self::EVENTOS_CON_ASIGNACION, true)) {
            return null;
        }

        return $asignacionActiva?->id;
    }
}