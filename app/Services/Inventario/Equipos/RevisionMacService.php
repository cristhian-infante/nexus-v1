<?php

namespace App\Services\Inventario\Equipos;

use App\Models\Equipo;
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\DB;

/**
 * Revisión de las MAC (WiFi y Ethernet) del inventario: las incompletas (no tienen 12 hexadecimales)
 * y las repetidas entre equipos distintos. Las MAC se comparan sin separadores ni mayúsculas.
 */
class RevisionMacService
{
    public const CAMPOS = ['mac_wifi', 'mac_ethernet'];

    /** "aa-bb-cc-dd-ee-ff", "AABB.CCDD.EEFF"… → "AABBCCDDEEFF" */
    public static function normalizar(?string $mac): string
    {
        return strtoupper((string) preg_replace('/[^0-9a-f]/i', '', (string) $mac));
    }

    /** "AABBCCDDEEFF" → "AA:BB:CC:DD:EE:FF" (lo que no tiene 12 hexadecimales queda tal cual) */
    public static function formatear(?string $mac): ?string
    {
        $limpia = self::normalizar($mac);

        if ($limpia === '') {
            return null;
        }

        return strlen($limpia) === 12 ? implode(':', str_split($limpia, 2)) : trim((string) $mac);
    }

    public static function esValida(?string $mac): bool
    {
        return (bool) preg_match('/^[0-9A-F]{12}$/', self::normalizar($mac));
    }

    /**
     * Etiquetas de los otros equipos que ya usan esta MAC (en WiFi o Ethernet).
     *
     * @return list<string>
     */
    public function equiposConMac(?string $mac, ?int $exceptoEquipoId = null): array
    {
        $buscada = self::normalizar($mac);

        if ($buscada === '') {
            return [];
        }

        return $this->macsRegistradas()
            ->filter(fn (array $fila) => $fila['mac'] === $buscada && $fila['id'] !== $exceptoEquipoId)
            ->pluck('etiqueta')
            ->unique()
            ->values()
            ->all();
    }

    /**
     * Equipos que tienen alguna MAC por corregir, con el detalle de cada problema.
     *
     * @return Collection<int, array{id: int, etiqueta: string, estado: string, tipo_activo: ?string, modelo: ?string, mac_wifi: ?string, mac_ethernet: ?string, problemas: list<array{campo: string, tipo: 'incompleta'|'duplicada', con: list<string>}>}>
     */
    public function equiposConProblemas(): Collection
    {
        $macs = $this->macsRegistradas();
        $porMac = $macs->groupBy('mac');
        $problemasPorEquipo = [];

        foreach ($macs as $fila) {
            if (strlen($fila['mac']) !== 12) {
                $problemasPorEquipo[$fila['id']][] = ['campo' => $fila['campo'], 'tipo' => 'incompleta', 'con' => []];

                continue;
            }

            $otros = $porMac[$fila['mac']]
                ->where('id', '!=', $fila['id'])
                ->pluck('etiqueta')
                ->unique()
                ->values()
                ->all();

            if ($otros !== []) {
                $problemasPorEquipo[$fila['id']][] = ['campo' => $fila['campo'], 'tipo' => 'duplicada', 'con' => $otros];
            }
        }

        if ($problemasPorEquipo === []) {
            return collect();
        }

        return Equipo::query()
            ->with(['tipoActivo:id,nombre', 'modelo:id,nombre'])
            ->whereIn('id', array_keys($problemasPorEquipo))
            ->orderBy('etiqueta')
            ->get(['id', 'etiqueta', 'estado', 'tipo_activo_id', 'modelo_id', 'mac_wifi', 'mac_ethernet'])
            ->map(fn (Equipo $equipo) => [
                'id' => $equipo->id,
                'etiqueta' => $equipo->etiqueta,
                'estado' => $equipo->estado,
                'tipo_activo' => $equipo->tipoActivo?->nombre,
                'modelo' => $equipo->modelo?->nombre,
                'mac_wifi' => $equipo->mac_wifi,
                'mac_ethernet' => $equipo->mac_ethernet,
                'problemas' => $problemasPorEquipo[$equipo->id],
            ])
            ->values();
    }

    public function contarEquiposConProblemas(): int
    {
        return $this->equiposConProblemas()->count();
    }

    /**
     * Una fila por cada MAC escrita en un equipo vigente (los de la papelera no cuentan).
     *
     * @return Collection<int, array{id: int, etiqueta: string, campo: string, mac: string}>
     */
    protected function macsRegistradas(): Collection
    {
        return DB::table('equipos')
            ->whereNull('deleted_at')
            ->where(fn ($q) => $q->whereNotNull('mac_wifi')->orWhereNotNull('mac_ethernet'))
            ->get(['id', 'etiqueta', 'mac_wifi', 'mac_ethernet'])
            ->flatMap(fn (object $equipo) => collect(self::CAMPOS)
                ->map(fn (string $campo) => [
                    'id' => (int) $equipo->id,
                    'etiqueta' => $equipo->etiqueta,
                    'campo' => $campo,
                    'mac' => self::normalizar($equipo->{$campo}),
                ])
                ->filter(fn (array $fila) => $fila['mac'] !== ''))
            ->values();
    }
}
