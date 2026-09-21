// pages/operaciones/compras/Components/sections/DocumentoSection.tsx

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/shared/FormField";
import { FileText } from "lucide-react";
import {
  DOCUMENTO_ACCEPTED_TYPES,
  MAX_DOCUMENTO_SIZE_MB,
} from "../../constants/compra.constants";

interface Props {
  documento: File | null;
  error: string | null;
  onChange: (file: File | null) => void;
  existingPath?: string | null;
}
const UPLOADS_URL = import.meta.env.VITE_UPLOADS_URL || '/uploads';

export function DocumentoSection({
  documento,
  error,
  onChange,
  existingPath,
}: Props) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle>Documento</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <FormField
          label="Factura / orden de compra (PDF o imagen)"
          htmlFor="documento"
          error={error ?? undefined}
        >
          <Input
            id="documento"
            type="file"
            accept={DOCUMENTO_ACCEPTED_TYPES}
            onChange={(e) => onChange(e.target.files?.[0] ?? null)}
          />
          <p className="text-xs text-muted-foreground mt-1">
            Máximo {MAX_DOCUMENTO_SIZE_MB} MB. Formatos: PDF, JPG, PNG.
          </p>
        </FormField>

        {documento && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground rounded-md border p-3">
            <FileText className="size-4 shrink-0" />
            <span className="font-medium">{documento.name}</span>
            <span>({(documento.size / 1024 / 1024).toFixed(2)} MB)</span>
          </div>
        )}

        {!documento && existingPath && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground rounded-md border p-3">
            <FileText className="size-4 shrink-0" />
            <span>Documento actual:</span>
            <a
              href={`${UPLOADS_URL}/${existingPath}`}
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-primary"
            >
              ver archivo
            </a>
            <span className="ml-1">(subir uno nuevo lo reemplaza)</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}