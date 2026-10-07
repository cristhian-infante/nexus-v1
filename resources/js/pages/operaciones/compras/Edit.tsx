// pages/operaciones/compras/Edit.tsx

import { Head, router } from "@inertiajs/react";
import { dashboard } from "@/routes";
import operaciones from "@/routes/operaciones";
import CompraForm from "./Components/CompraForm";
import { CompraEditProps } from "./types/compra";

export default function ComprasEdit({
  compra,
  tiposCambio,
  equiposDisponibles,
  empresas,
}: CompraEditProps) {
  const handleCancel = () => {
    router.visit(operaciones.compras.index());
  };

  return (
    <>
      <Head title={`Editar compra ${compra.numero_documento}`} />
      <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
        <div>
          <h1 className="text-2xl font-bold">Editar compra</h1>
          <p className="text-muted-foreground">
            {compra.numero_documento} — {compra.proveedor}
          </p>
        </div>

        <CompraForm
          compra={compra}
          initialItems={compra.items ?? []}
          tiposCambio={tiposCambio}
          equiposDisponibles={equiposDisponibles}
          empresas={empresas}
          onCancel={handleCancel}
        />
      </div>
    </>
  );
}

ComprasEdit.layout = {
  breadcrumbs: [
    { title: 'Dashboard', href: dashboard() },
    { title: 'Operaciones', href: '#' },
    { title: 'Compras', href: operaciones.compras.index() },
    { title: 'Editar' },
  ],
};