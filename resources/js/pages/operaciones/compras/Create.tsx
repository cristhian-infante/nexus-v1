import { Head } from "@inertiajs/react";
import { dashboard } from "@/routes";
import operaciones from "@/routes/operaciones";
import CompraForm from "./Components/CompraForm";
import { CompraCreateProps } from "./types/compra";

export default function ComprasCreate({
  tiposCambio,
  equiposDisponibles,
  empresas,
}: CompraCreateProps) {
  return (
    <>
      <Head title="Registrar compra o alquiler" />
      <div className="flex h-full flex-1 flex-col gap-4 rounded-xl p-4">
        <div>
          <h1 className="text-2xl font-bold">Registrar compra o alquiler</h1>
          <p className="text-muted-foreground">
            Completa los datos de la compra o alquiler y vincula los equipos.
          </p>
        </div>

        <CompraForm
          tiposCambio={tiposCambio}
          equiposDisponibles={equiposDisponibles}
          empresas={empresas}
        />
      </div>
    </>
  );
}

ComprasCreate.layout = {
  breadcrumbs: [
    { title: 'Dashboard', href: dashboard() },
    { title: 'Operaciones', href: '#' },
    { title: 'Compras', href: operaciones.compras.index() },
    { title: 'Crear' },
  ],
};