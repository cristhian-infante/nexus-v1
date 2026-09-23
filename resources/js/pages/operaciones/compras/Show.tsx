// pages/operaciones/compras/Show.tsx

import { Head, Link } from "@inertiajs/react";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Pencil } from "lucide-react";
import { dashboard } from "@/routes";
import operaciones from "@/routes/operaciones";
import { usePermissions } from "@/hooks/use-permissions";
import { Compra } from "./types/compra";
import { CompraHeader } from "./Components/show/CompraHeader";
import { ProveedorCard } from "./Components/show/ProveedorCard";
import { CondicionesCard } from "./Components/show/CondicionesCard";
import { DocumentoCard } from "./Components/show/DocumentoCard";
import { ItemsTable } from "./Components/show/ItemsTable";

interface Props {
  compra: Compra;
}

export default function ComprasShow({ compra }: Props) {
  const { can } = usePermissions();

  return (
    <>
      <Head title={`Compra ${compra.numero_documento}`} />

      <div className="flex h-full flex-1 flex-col gap-4 p-4">
        {/* Acciones */}
        <div className="flex items-center justify-between">
          <Button variant="ghost" size="sm" asChild>
            <Link href={operaciones.compras.index()}>
              <ArrowLeft className="mr-2 size-4" />
              Volver a compras
            </Link>
          </Button>

          {can("operaciones.compras.editar") && (
            <Button size="sm" asChild>
              <Link href={operaciones.compras.edit(String(compra.numero_documento))}>
                <Pencil className="mr-2 size-4" />
                Editar compra
              </Link>
            </Button>
          )}
        </div>

        {/* Identidad + montos */}
        <CompraHeader compra={compra} />

        {/* Detalle en 3 columnas: sin huecos en blanco */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          <ProveedorCard compra={compra} />
          <CondicionesCard compra={compra} />
          <DocumentoCard compra={compra} className="h-full md:col-span-2 xl:col-span-1" />
        </div>

        {/* Equipos */}
        <ItemsTable items={compra.items ?? []} moneda={compra.moneda} />
      </div>
    </>
  );
}

ComprasShow.layout = {
  breadcrumbs: [
    { title: "Dashboard", href: dashboard() },
    { title: "Operaciones", href: "#" },
    { title: "Compras", href: operaciones.compras.index() },
    { title: "Ver" },
  ],
};