// pages/operaciones/compras/hooks/useCompraForm.ts

import { useForm } from "@inertiajs/react";
import { useCallback, useMemo, useState } from "react";
import { toast } from "sonner";
import {
  Compra,
  CompraFormData,
  CompraItem,
  CompraItemForm,
  EquipoOption,
  ModelTemplate,
} from "../types/compra";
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
    numero_documento: compra?.numero_documento ?? '',
    fecha_compra: toDateInput(compra?.fecha_compra),
    proveedor: compra?.proveedor ?? '',
    proveedor_contacto: compra?.proveedor_contacto ?? '',
    proveedor_telefono: compra?.proveedor_telefono ?? '',
    tipo_compra: (compra?.tipo_compra ?? '') as CompraFormData['tipo_compra'],
    moneda: (compra?.moneda ?? '') as CompraFormData['moneda'],
    subtotal: compra?.subtotal ?? '',
    igv: compra?.igv ?? '',
    tipo_cambio_id: compra?.tipo_cambio_id ? String(compra.tipo_cambio_id) : '',
    condiciones_garantia: compra?.condiciones_garantia ?? '',
    documentos: compra?.documentos?.map((d) => d.url) ?? [],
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

  const { data, setData, processing, errors, reset, transform, post, put, setError, clearErrors } =
    useForm<CompraFormData>(buildInitialData(compra));

  const [items, setItems] = useState<CompraItemForm[]>(() =>
    initialItems.map(buildItemFromExisting)
  );

  const [templates, setTemplates] = useState<Record<number, ModelTemplate>>(
    () => buildInitialTemplates(initialItems.map(buildItemFromExisting))
  );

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
  const puedeGuardar = items.length > 0 && !excedeTotal;

  // ============================================
  // Handlers
  // ============================================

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

  const buildPayload = useCallback(() => {
    return {
      ...data,
      // Se envían todas (también las vacías) para que los índices de error
      // del backend (documentos.0, documentos.1...) coincidan con los inputs.
      // El service descarta las vacías al guardar.
      documentos: (data.documentos ?? []).map((u) => u.trim()),
      items: items.map((item) => ({
        equipo_id: item.equipo_id,
        empresa_id: item.empresa_id || null,
        precio_compra_soles: item.precio_compra_soles || null,
        precio_compra_dolares: item.precio_compra_dolares || null,
        precio_alquiler_soles: item.precio_alquiler_soles || null,
        precio_alquiler_dolares: item.precio_alquiler_dolares || null,
        garantia_meses: item.garantia_meses || null,
        observaciones: item.observaciones || null,
      })),
    };
  }, [data, items]);

  const submit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      clearErrors();

      // Guards de validación (antes cortaban el envío sin avisar)
      if (items.length === 0) {
        setError('items' as keyof CompraFormData, 'Agrega al menos un equipo a la compra.');
        toast.error('Agrega al menos un equipo a la compra.');
        return;
      }
      if (excedeTotal) {
        toast.error('La suma de los precios de los equipos supera el total de la compra.');
        return;
      }

      setIsSubmitting(true);

      // Se envía con el post/put de useForm (no con router.*) para que los errores de validación
      // del backend lleguen a `errors` y se muestren en el formulario. Los items viven en otro
      // estado, por eso se agregan con transform.
      transform(() => buildPayload());

      const options = {
        preserveScroll: true,
        onSuccess: () => {
          reset();
          setItems([]);
          setTemplates({});
          onSuccess?.();
        },
        // Algunos errores (precios de items, documentos) no tienen un campo visible: se resumen aquí
        onError: (errs: Record<string, string>) => {
          const mensajes = [...new Set(Object.values(errs))];
          toast.error('No se pudo guardar la compra', {
            description: mensajes.slice(0, 3).join(' · ') + (mensajes.length > 3 ? ` (+${mensajes.length - 3} más)` : ''),
          });
        },
        onFinish: () => setIsSubmitting(false),
      };

      if (isEditMode && compra) {
        put(`/operaciones/compras/${compra.numero_documento}`, options);
      } else {
        post('/operaciones/compras', options);
      }
    },
    [buildPayload, isEditMode, compra, items.length, onSuccess, reset, excedeTotal, transform, post, put, setError, clearErrors]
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
    submit,
    sumaItems,
    totalCompra,
    excedeTotal,
    puedeGuardar,
    esAlquiler,
    esUSD,
  };
}