// pages/operaciones/compras/hooks/useCompraForm.ts

import { router, useForm } from "@inertiajs/react";
import { useCallback, useMemo, useState } from "react";
import {
  Compra,
  CompraFormData,
  CompraItem,
  CompraItemForm,
  EquipoOption,
  ModelTemplate,
} from "../types/compra";
import { MAX_DOCUMENTO_SIZE_MB } from "../constants/compra.constants";
import { toDateInput } from "@/lib/formatters";

interface UseCompraFormProps {
  compra?: Compra | null;
  initialItems?: CompraItem[];
  onSuccess?: () => void;
}

// ============================================
// Helpers
// ============================================

function buildInitialData(compra?: Compra | null): CompraFormData {
  return {
    numero_compra: compra?.numero_compra ?? '',
    fecha_compra: toDateInput(compra?.fecha_compra),
    orden_compra: compra?.orden_compra ?? '',
    factura_numero: compra?.factura_numero ?? '',
    factura_fecha: toDateInput(compra?.factura_fecha),
    proveedor: compra?.proveedor ?? '',
    proveedor_contacto: compra?.proveedor_contacto ?? '',
    proveedor_telefono: compra?.proveedor_telefono ?? '',
    tipo_compra: compra?.tipo_compra ?? '',
    estado_compra: compra?.estado_compra ?? '',
    fecha_entrega_estimada: toDateInput(compra?.fecha_entrega_estimada),
    fecha_entrega_real: toDateInput(compra?.fecha_entrega_real),
    moneda: compra?.moneda ?? '',
    subtotal: compra?.subtotal ?? '',
    igv: compra?.igv ?? '',
    tipo_cambio_id: compra?.tipo_cambio_id ? String(compra.tipo_cambio_id) : '',
    forma_pago: compra?.forma_pago ?? '',
    dias_credito: compra?.dias_credito != null ? String(compra.dias_credito) : '',
    condiciones_garantia: compra?.condiciones_garantia ?? '',
    observaciones: compra?.observaciones ?? '',
  };
}

function buildEquipoOptionFromItem(item: CompraItem): EquipoOption {
  const fabricante = item.equipo?.modelo?.fabricante?.nombre;
  const modelo = item.equipo?.modelo?.nombre;
  const sublabel = [fabricante, modelo].filter(Boolean).join(' · ');

  return {
    id: item.equipo_id,
    label: item.equipo?.etiqueta ?? `Equipo #${item.equipo_id}`,
    sublabel,
    serie: item.equipo?.numero_serie ?? null,
    empresa_id: item.equipo?.empresa_id ?? null,
    modelo_id: item.equipo?.modelo_id ?? item.equipo?.modelo?.id ?? null,
  };
}

function buildItemFromExisting(item: CompraItem): CompraItemForm {
  return {
    equipo: buildEquipoOptionFromItem(item),
    equipo_id: item.equipo_id,
    empresa_id: String(item.empresa_id ?? ''),
    precio_compra_soles: item.precio_compra_soles ?? '',
    precio_compra_dolares: item.precio_compra_dolares ?? '',
    precio_alquiler_soles: item.precio_alquiler_soles ?? '',
    precio_alquiler_dolares: item.precio_alquiler_dolares ?? '',
    garantia_meses: item.garantia_meses != null ? String(item.garantia_meses) : '',
    observaciones: item.observaciones ?? '',
  };
}

function extractTemplate(item: CompraItemForm): ModelTemplate {
  return {
    empresa_id: item.empresa_id,
    precio_compra_soles: item.precio_compra_soles,
    precio_compra_dolares: item.precio_compra_dolares,
    precio_alquiler_soles: item.precio_alquiler_soles,
    precio_alquiler_dolares: item.precio_alquiler_dolares,
    garantia_meses: item.garantia_meses,
  };
}

function buildInitialTemplates(
  items: CompraItemForm[]
): Record<number, ModelTemplate> {
  const templates: Record<number, ModelTemplate> = {};
  for (const item of items) {
    const modelId = item.equipo.modelo_id;
    if (modelId && !templates[modelId]) {
      templates[modelId] = extractTemplate(item);
    }
  }
  return templates;
}

function buildEmptyItem(
  equipo: EquipoOption,
  template?: ModelTemplate
): CompraItemForm {
  return {
    equipo,
    equipo_id: equipo.id,
    empresa_id: equipo.empresa_id
      ? String(equipo.empresa_id)
      : template?.empresa_id ?? '',
    precio_compra_soles: template?.precio_compra_soles ?? '',
    precio_compra_dolares: template?.precio_compra_dolares ?? '',
    precio_alquiler_soles: template?.precio_alquiler_soles ?? '',
    precio_alquiler_dolares: template?.precio_alquiler_dolares ?? '',
    garantia_meses: template?.garantia_meses ?? '',
    observaciones: '',
  };
}

// ============================================
// Hook
// ============================================

export function useCompraForm({
  compra = null,
  initialItems = [],
  onSuccess,
}: UseCompraFormProps) {
  const isEditMode = !!compra?.id;

  const { data, setData, processing, errors, reset } = useForm<CompraFormData>(
    buildInitialData(compra)
  );

  const [items, setItems] = useState<CompraItemForm[]>(() =>
    initialItems.map(buildItemFromExisting)
  );

  const [templates, setTemplates] = useState<Record<number, ModelTemplate>>(
    () => buildInitialTemplates(initialItems.map(buildItemFromExisting))
  );

  const [documento, setDocumento] = useState<File | null>(null);
  const [documentoError, setDocumentoError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ============================================
  // Cálculos derivados para validación visual
  // ============================================

  const esAlquiler = data.tipo_compra === 'ALQUILER';
  const esUSD = data.moneda === 'USD';

  /**
   * Suma de items según tipo de compra y moneda actual.
   */
  const sumaItems = useMemo(() => {
    return items.reduce((acc, item) => {
      const valor = (() => {
        if (esAlquiler && esUSD) return parseFloat(item.precio_alquiler_dolares) || 0;
        if (esAlquiler) return parseFloat(item.precio_alquiler_soles) || 0;
        if (esUSD) return parseFloat(item.precio_compra_dolares) || 0;
        return parseFloat(item.precio_compra_soles) || 0;
      })();
      return acc + valor;
    }, 0);
  }, [items, esAlquiler, esUSD]);

  /**
   * Total calculado de la compra (subtotal + igv).
   */
  const totalCompra = useMemo(() => {
    const subtotal = parseFloat(data.subtotal) || 0;
    const igv = parseFloat(data.igv) || 0;
    return subtotal + igv;
  }, [data.subtotal, data.igv]);

  /**
   * ¿La suma de items excede el total de la compra?
   */
  const excedeTotal = totalCompra > 0 && sumaItems > totalCompra;

  /**
   * ¿Se puede guardar el formulario?
   */
  const puedeGuardar =
    items.length > 0 &&
    !excedeTotal &&
    !documentoError;

  // ============================================
  // Handlers
  // ============================================

  const handleDocumentoChange = useCallback((file: File | null) => {
    if (!file) {
      setDocumento(null);
      setDocumentoError(null);
      return;
    }
    if (file.size > MAX_DOCUMENTO_SIZE_MB * 1024 * 1024) {
      setDocumentoError(`El archivo no debe superar ${MAX_DOCUMENTO_SIZE_MB} MB`);
      setDocumento(null);
      return;
    }
    setDocumentoError(null);
    setDocumento(file);
  }, []);

  const addItem = useCallback(
    (equipo: EquipoOption) => {
      setItems((prev) => {
        if (prev.some((i) => i.equipo_id === equipo.id)) return prev;

        const template = equipo.modelo_id
          ? templates[equipo.modelo_id]
          : undefined;

        return [...prev, buildEmptyItem(equipo, template)];
      });
    },
    [templates]
  );

  const removeItem = useCallback((equipoId: number) => {
    setItems((prev) => {
      const removed = prev.find((i) => i.equipo_id === equipoId);
      const next = prev.filter((i) => i.equipo_id !== equipoId);

      if (removed?.equipo.modelo_id) {
        const modelId = removed.equipo.modelo_id;
        const remaining = next.find((i) => i.equipo.modelo_id === modelId);

        setTemplates((prevT) => {
          const copy = { ...prevT };
          if (remaining) {
            copy[modelId] = extractTemplate(remaining);
          } else {
            delete copy[modelId];
          }
          return copy;
        });
      }

      return next;
    });
  }, []);

  const updateItem = useCallback(
    (equipoId: number, field: keyof CompraItemForm, value: string) => {
      setItems((prev) =>
        prev.map((i) =>
          i.equipo_id === equipoId ? { ...i, [field]: value } : i
        )
      );
    },
    []
  );

  const buildFormData = useCallback((): FormData => {
    const formData = new FormData();

    (Object.keys(data) as Array<keyof CompraFormData>).forEach((key) => {
      const value = data[key];
      if (value !== '' && value !== null && value !== undefined) {
        formData.append(key, String(value));
      }
    });

    items.forEach((item, index) => {
      const add = (key: string, value: unknown) => {
        if (value !== '' && value !== null && value !== undefined) {
          formData.append(`items[${index}][${key}]`, String(value));
        }
      };
      add('equipo_id', item.equipo_id);
      add('empresa_id', item.empresa_id);
      add('precio_compra_soles', item.precio_compra_soles);
      add('precio_compra_dolares', item.precio_compra_dolares);
      add('precio_alquiler_soles', item.precio_alquiler_soles);
      add('precio_alquiler_dolares', item.precio_alquiler_dolares);
      add('garantia_meses', item.garantia_meses);
      add('observaciones', item.observaciones);
    });

    if (documento) {
      formData.append('documento', documento);
    }

    return formData;
  }, [data, items, documento]);

  const submit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();

      // Guards de validación
      if (documentoError) return;
      if (items.length === 0) return;
      if (excedeTotal) return;   // ✅ Bloquea submit si excede

      setIsSubmitting(true);
      const formData = buildFormData();

      const options = {
        forceFormData: true,
        preserveScroll: true,
        onSuccess: () => {
          reset();
          setItems([]);
          setTemplates({});
          setDocumento(null);
          onSuccess?.();
        },
        onFinish: () => setIsSubmitting(false),
      };

      if (isEditMode && compra) {
        formData.append('_method', 'put');
        router.post(`/operaciones/compras/${compra.numero_compra}`, formData, options);
      } else {
        router.post('/operaciones/compras', formData, options);
      }
    },
    [buildFormData, documentoError, isEditMode, compra, items.length, onSuccess, reset, excedeTotal]
  );

  return {
    data,
    setData,
    errors,
    processing: processing || isSubmitting,
    isEditMode,
    items,
    templates,
    addItem,
    removeItem,
    updateItem,
    documento,
    documentoError,
    handleDocumentoChange,
    submit,
    sumaItems,
    totalCompra,
    excedeTotal,
    puedeGuardar,
    esAlquiler,
    esUSD,
  };
}