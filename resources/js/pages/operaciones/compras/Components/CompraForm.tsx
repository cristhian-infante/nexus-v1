// pages/operaciones/compras/Components/CompraForm.tsx

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useCompraForm } from "../hooks/useCompraForm";
import { InformacionGeneralSection } from "./sections/InformacionGeneralSection";
import { MontosDocumentoSection } from "./sections/MontosDocumentoSection";
import { ItemsSection } from "./sections/ItemsSection";
import { TipoCambioModal } from "./TipoCambioModal";
import {
  Compra,
  CompraItem,
  EquipoOption,
  Option,
} from "../types/compra";

interface CompraFormProps {
  compra?: Compra | null;
  initialItems?: CompraItem[];
  tiposCambio: Option[];
  equiposDisponibles: EquipoOption[];
  empresas: Option[];
  onSuccess?: () => void;
  onCancel?: () => void;
}

export default function CompraForm({
  compra = null,
  initialItems = [],
  tiposCambio: initialTiposCambio,
  equiposDisponibles,
  empresas,
  onSuccess,
  onCancel,
}: CompraFormProps) {
  const form = useCompraForm({ compra, initialItems, onSuccess });

  // --- ESTADO PARA EL MODAL Y LA LISTA DE TIPOS DE CAMBIO ---
  const [isTipoCambioModalOpen, setIsTipoCambioModalOpen] = useState(false);
  const [tiposCambio, setTiposCambio] = useState<Option[]>(initialTiposCambio || []);

  // Sincronizar si la prop initialTiposCambio cambia desde el padre
  useEffect(() => {
    setTiposCambio(initialTiposCambio || []);
  }, [initialTiposCambio]);

  // Función que se ejecuta cuando se guarda un nuevo tipo de cambio en el modal
  const handleSaveTipoCambio = (nuevoTipoCambio: Option) => {
    setTiposCambio(prev => [...prev, nuevoTipoCambio]);
    form.setData('tipo_cambio_id', String(nuevoTipoCambio.id));
    setIsTipoCambioModalOpen(false);
  };

  return (
    <>
      <form
        onSubmit={form.submit}
        className="flex flex-col gap-4 w-full"
      >
        {/* Bloque 1: Información de la compra (datos + proveedor + condiciones) */}
        <InformacionGeneralSection
          data={form.data}
          errors={form.errors}
          setData={form.setData}
        />

        {/* Bloque 2: Montos + Documento de respaldo */}
        <MontosDocumentoSection
          data={form.data}
          errors={form.errors}
          setData={form.setData}
          tiposCambio={tiposCambio}
          onOpenTipoCambioModal={() => setIsTipoCambioModalOpen(true)}
        />

        {/* Bloque 3: Items (full width) */}
        <ItemsSection
          items={form.items}
          equiposDisponibles={equiposDisponibles}
          empresas={empresas}
          templates={form.templates}
          errors={form.errors as Record<string, string | undefined>}
          onAdd={form.addItem}
          onRemove={form.removeItem}
          onUpdate={form.updateItem}
          moneda={form.data.moneda}
          tipoCompra={form.data.tipo_compra}
          excedeTotal={form.excedeTotal}
          sumaItems={form.sumaItems}
          totalCompra={form.totalCompra}
        />

        {/* Botones */}
        <div className="flex gap-3 justify-end pt-2">
          {onCancel && (
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancelar
            </Button>
          )}
          <Button
            type="submit"
            disabled={form.processing || !form.puedeGuardar}
            title={form.excedeTotal ? "La suma de los items excede el total" : undefined}
          >
            {form.isEditMode ? 'Actualizar' : 'Guardar'}
          </Button>
        </div>
      </form>

      {/* MODAL PARA CREAR NUEVO TIPO DE CAMBIO */}
      <TipoCambioModal
        isOpen={isTipoCambioModalOpen}
        onClose={() => setIsTipoCambioModalOpen(false)}
        onCreated={handleSaveTipoCambio}
      />
    </>
  );
}