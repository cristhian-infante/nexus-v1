// pages/operaciones/compras/Components/CompraForm.tsx

import { useState, useEffect } from "react"; // <-- Agregado useState y useEffect
import { Button } from "@/components/ui/button";
import { useCompraForm } from "../hooks/useCompraForm";
import { DatosGeneralesSection } from "./sections/DatosGeneralesSection";
import { ProveedorSection } from "./sections/ProveedorSection";
import { CondicionesComercialesSection } from "./sections/CondicionesComercialesSection";
import { MontosSection } from "./sections/MontosSection";
import { ItemsSection } from "./sections/ItemsSection";
import { DocumentoSection } from "./sections/DocumentoSection";
import { TipoCambioModal } from "./TipoCambioModal"; // <-- Importamos el modal (debes crearlo)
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
    // 1. Agregamos el nuevo tipo de cambio a la lista local
    setTiposCambio(prev => [...prev, nuevoTipoCambio]);

    // 2. Seleccionamos automáticamente el nuevo tipo de cambio en el formulario
    form.setData('tipo_cambio_id', String(nuevoTipoCambio.id));

    // 3. Cerramos el modal
    setIsTipoCambioModalOpen(false);
  };

  return (
    <>
      <form
        onSubmit={form.submit}
        className="flex flex-col gap-4 w-full"
      >
        {/* Fila 1: Datos generales + Proveedor */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <DatosGeneralesSection
            data={form.data}
            errors={form.errors}
            setData={form.setData}
          />
          <ProveedorSection
            data={form.data}
            errors={form.errors}
            setData={form.setData}
          />
        </div>

        {/* Fila 2: Condiciones comerciales (full width) */}
        <CondicionesComercialesSection
          data={form.data}
          errors={form.errors}
          setData={form.setData}
        />

        {/* Fila 3: Montos + Documento */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <MontosSection
            data={form.data}
            errors={form.errors}
            setData={form.setData}
            tiposCambio={tiposCambio}
            onOpenTipoCambioModal={() => setIsTipoCambioModalOpen(true)} // <-- ¡AQUÍ ESTÁ LA CONEXIÓN!
          />
          <DocumentoSection
            documento={form.documento}
            error={form.documentoError}
            onChange={form.handleDocumentoChange}
            existingPath={compra?.documento_path}
          />
        </div>

        {/* Fila 4: Items (full width) */}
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

        {/* Fila 5: botones */}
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
      {/* Este modal debe estar fuera del <form> para evitar que el botón "Guardar" del modal 
          dispare el submit del formulario principal. */}
      <TipoCambioModal
        isOpen={isTipoCambioModalOpen}
        onClose={() => setIsTipoCambioModalOpen(false)}
        onCreated={handleSaveTipoCambio}
      />
    </>
  );
}