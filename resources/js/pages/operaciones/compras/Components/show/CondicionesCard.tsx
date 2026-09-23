// pages/operaciones/compras/Components/show/CondicionesCard.tsx

import { CalendarClock, MessageSquareText, ShieldCheck } from "lucide-react";
import { Compra } from "../../types/compra";
import { InfoRow, SectionCard } from "./SectionCard";
import { formatMeses, resumenGarantia } from "./utils";

interface Props {
  compra: Compra;
}

export function CondicionesCard({ compra }: Props) {
  const garantia = resumenGarantia(compra.items ?? []);

  const garantiaTexto = garantia.uniforme
    ? garantia.meses
      ? formatMeses(garantia.meses)
      : null
    : "Varía por equipo";

  return (
    <SectionCard icon={ShieldCheck} title="Garantía y condiciones" className="h-full">
      <dl className="space-y-4">
        <InfoRow icon={CalendarClock} label="Garantía de equipos" value={garantiaTexto} />

        <Bloque icon={ShieldCheck} label="Condiciones de garantía" texto={compra.condiciones_garantia} />
        <Bloque icon={MessageSquareText} label="Observaciones" texto={compra.observaciones} vacio="Sin observaciones" />
      </dl>
    </SectionCard>
  );
}

function Bloque({
  icon: Icon,
  label,
  texto,
  vacio = "No especificado",
}: {
  icon: typeof ShieldCheck;
  label: string;
  texto: string | null;
  vacio?: string;
}) {
  return (
    <div className="space-y-1.5">
      <dt className="inline-flex items-center gap-2 text-sm text-muted-foreground">
        <Icon className="size-3.5" />
        {label}
      </dt>
      <dd className="rounded-md bg-muted/40 px-3 py-2 text-sm">
        {texto ? (
          <span className="whitespace-pre-wrap">{texto}</span>
        ) : (
          <span className="text-muted-foreground">{vacio}</span>
        )}
      </dd>
    </div>
  );
}