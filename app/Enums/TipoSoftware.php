<?php

namespace App\Enums;


enum TipoSoftware: string
{
    case SistemaOperativo = 'sistema_operativo';
    case Antivirus        = 'antivirus';
    case Aplicacion       = 'aplicacion';

    public function etiqueta(): string
    {
        return match ($this) {
            self::SistemaOperativo => 'Sistema operativo',
            self::Antivirus        => 'Antivirus',
            self::Aplicacion       => 'Aplicación',
        };
    }

    public function etiquetaPlural(): string
    {
        return match ($this) {
            self::SistemaOperativo => 'Sistemas operativos',
            self::Antivirus        => 'Antivirus',
            self::Aplicacion       => 'Aplicaciones',
        };
    }

    /**
     * Segmento de URL y de permisos: /software/{slug} → inventario.{slug}.ver
     */
    public function slug(): string
    {
        return match ($this) {
            self::SistemaOperativo => 'sistemas-operativos',
            self::Antivirus        => 'antivirus',
            self::Aplicacion       => 'aplicaciones',
        };
    }

    public function permiso(string $accion): string
    {
        return "inventario.{$this->slug()}.{$accion}";
    }

    public static function fromSlug(string $slug): self
    {
        foreach (self::cases() as $tipo) {
            if ($tipo->slug() === $slug) {
                return $tipo;
            }
        }

        throw new \ValueError("Tipo de software no válido: {$slug}");
    }

    /**
     * Regex para restringir el parámetro {tipo} en las rutas.
     */
    public static function patronSlugs(): string
    {
        return implode('|', array_map(fn (self $tipo) => $tipo->slug(), self::cases()));
    }
}
