import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/shared/FormField";
import { FileText, ExternalLink } from "lucide-react";

interface Props {
  documentoUrl?: string | null;
  error: string | null;
  onChange: (url: string) => void;
}

export function DocumentoSection({
  documentoUrl = "",
  error,
  onChange,
}: Props) {
  const url = documentoUrl ?? "";

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle>Documento</CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        <FormField
          label="URL del documento"
          htmlFor="documento_url"
          error={error ?? undefined}
        >
          <Input
            id="documento_url"
            type="url"
            placeholder="https://ejemplo.com/documento.pdf"
            value={url}
            onChange={(e) => onChange(e.target.value)}
          />

          <p className="mt-1 text-xs text-muted-foreground">
            Ingresa la URL donde se encuentra almacenado el documento de la
            compra.
          </p>
        </FormField>

        {url.trim() !== "" && (
          <div className="flex items-center gap-3 rounded-md border p-3">
            <FileText className="size-4 shrink-0 text-muted-foreground" />

            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium">
                Documento registrado
              </p>

              <p className="truncate text-xs text-muted-foreground">
                {url}
              </p>
            </div>

            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-primary hover:underline"
            >
              Ver
              <ExternalLink className="size-3.5" />
            </a>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
