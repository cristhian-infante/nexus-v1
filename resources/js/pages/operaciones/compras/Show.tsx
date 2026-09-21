// pages/operaciones/compras/Show.tsx

import { Head, Link } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { Pencil, ArrowLeft } from "lucide-react";
import { dashboard } from "@/routes";
import operaciones from "@/routes/operaciones";
import { Compra } from "./types/compra";
import { CompraHeader } from "./Components/show/CompraHeader";
import { DatosGeneralesCard } from "./Components/show/DatosGeneralesCard";
import { ProveedorCard } from "./Components/show/ProveedorCard";
import { CondicionesCard } from "./Components/show/CondicionesCard";
import { MontosCard } from "./Components/show/MontosCard";
import { DocumentoCard } from "./Components/show/DocumentoCard";
import { ItemsTable } from "./Components/show/ItemsTable";
import { usePermissions } from "@/hooks/use-permissions";

interface Props {
  compra: Compra;
}

export default function ComprasShow({ compra }: Props) {
  const { can } = usePermissions();

  return (
    <>
      <Head title={`Compra ${compra.numero_compra}`} />
      <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
        {/* Barra de acciones */}
        <div className="flex items-center justify-between">
          <Link href={operaciones.compras.index()}>
            <Button variant="ghost" size="sm">
              <ArrowLeft className="mr-2 size-4" />
              Volver
            </Button>
          </Link>

          {can('operaciones.compras.editar') && (
            <Link href={operaciones.compras.edit(String(compra.numero_compra))}>
              <Button size="sm">
                <Pencil className="mr-2 size-4" />
                Editar
              </Button>
            </Link>
          )}
        </div>

        {/* Header con info clave */}
        <CompraHeader compra={compra} />

        {/* Grid de cards */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <DatosGeneralesCard compra={compra} />
          <ProveedorCard compra={compra} />
        </div>

        <CondicionesCard compra={compra} />

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <MontosCard compra={compra} />
          <DocumentoCard compra={compra} />
        </div>

        {/* Items */}
        <ItemsTable items={compra.items ?? []} />
      </div>
    </>
  );
}

ComprasShow.layout = {
  breadcrumbs: [
    { title: 'Dashboard', href: dashboard() },
    { title: 'Operaciones', href: '#' },
    { title: 'Compras', href: operaciones.compras.index() },
    { title: 'Ver' },
  ],
};