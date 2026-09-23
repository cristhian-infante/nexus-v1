// pages/operaciones/compras/Components/show/ProveedorCard.tsx

import { Building2, Phone, User } from "lucide-react";
import { Compra } from "../../types/compra";
import { InfoRow, SectionCard } from "./SectionCard";
import { iniciales } from "./utils";

interface Props {
  compra: Compra;
}

export function ProveedorCard({ compra }: Props) {
  const telefono = compra.proveedor_telefono;

  return (
    <SectionCard icon={Building2} title="Proveedor" className="h-full">
      <div className="flex items-center gap-3">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-sm font-semibold text-muted-foreground">
          {iniciales(compra.proveedor)}
        </div>
        <p className="min-w-0 truncate font-semibold" title={compra.proveedor}>
          {compra.proveedor}
        </p>
      </div>

      <dl className="mt-4 space-y-2.5">
        <InfoRow icon={User} label="Contacto" value={compra.proveedor_contacto} />
        <InfoRow
          icon={Phone}
          label="Teléfono"
          numeric
          value={
            telefono && (
              <a href={`tel:${telefono.replace(/\s/g, "")}`} className="hover:text-primary hover:underline">
                {telefono}
              </a>
            )
          }
        />
      </dl>
    </SectionCard>
  );
}