// pages/operaciones/compras/Components/show/DocumentoCard.tsx

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Download, Eye, Files, FileText, FileX, Image as ImageIcon } from "lucide-react";
import { Compra } from "../../types/compra";
import { SectionCard } from "./SectionCard";

interface Props {
  compra: Compra;
  className?: string;
}

type TipoArchivo = "pdf" | "imagen" | "otro";

interface DocumentoVista {
  id: number;
  url: string;
  nombre: string;
  tipo: TipoArchivo;
}

function detectarTipo(url: string): TipoArchivo {
  const ext = url.split("?")[0].split(".").pop()?.toLowerCase() ?? "";
  if (ext === "pdf") return "pdf";
  if (["jpg", "jpeg", "png", "webp", "gif"].includes(ext)) return "imagen";
  return "otro";
}

function nombreDesdeUrl(url: string) {
  const ultimo = url.split("?")[0].split("/").filter(Boolean).pop() ?? "documento";
  try {
    return decodeURIComponent(ultimo);
  } catch {
    return ultimo;
  }
}

export function DocumentoCard({ compra, className }: Props) {
  const [preview, setPreview] = useState<DocumentoVista | null>(null);

  const documentos: DocumentoVista[] = (compra.documentos ?? []).map((d) => ({
    id: d.id,
    url: d.url,
    nombre: nombreDesdeUrl(d.url),
    tipo: detectarTipo(d.url),
  }));

  const cantidad = documentos.length;

  return (
    <>
      <SectionCard
        icon={Files}
        title="Documentos"
        description={cantidad ? `${cantidad} adjunto${cantidad === 1 ? "" : "s"}` : undefined}
        className={className}
        contentClassName={cantidad ? "p-2" : undefined}
      >
        {cantidad === 0 ? (
          <div className="flex h-full min-h-28 flex-col items-center justify-center gap-2 rounded-md border border-dashed text-center">
            <FileX className="size-6 text-muted-foreground/50" />
            <p className="text-sm font-medium">Sin documentos adjuntos</p>
            <p className="text-xs text-muted-foreground">Agrégalos desde Editar.</p>
          </div>
        ) : (
          // Altura máxima: con muchos documentos la lista hace scroll y la card no crece
          <ul className="max-h-64 space-y-1 overflow-y-auto">
            {documentos.map((doc) => {
              const Icono = doc.tipo === "imagen" ? ImageIcon : FileText;
              return (
                <li key={doc.id} className="flex items-center gap-3 rounded-md px-3 py-2 hover:bg-muted/50">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Icono className="size-4" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium" title={doc.url}>
                      {doc.nombre}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {doc.tipo === "pdf" ? "Documento PDF" : doc.tipo === "imagen" ? "Imagen" : "Enlace"}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center">
                    {doc.tipo !== "otro" && (
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-8"
                        onClick={() => setPreview(doc)}
                        aria-label={`Ver ${doc.nombre}`}
                        title="Ver"
                      >
                        <Eye className="size-4" />
                      </Button>
                    )}
                    <Button variant="ghost" size="icon" className="size-8" asChild>
                      <a
                        href={doc.url}
                        download={doc.nombre}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Descargar ${doc.nombre}`}
                        title="Descargar"
                      >
                        <Download className="size-4" />
                      </a>
                    </Button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </SectionCard>

      <Dialog open={!!preview} onOpenChange={(o) => !o && setPreview(null)}>
        <DialogContent className="flex h-[85vh] w-full max-w-4xl flex-col gap-0 p-0">
          <DialogHeader className="border-b px-4 py-3">
            <DialogTitle className="truncate text-sm">{preview?.nombre}</DialogTitle>
          </DialogHeader>
          <div className="min-h-0 flex-1 bg-muted/30">
            {preview?.tipo === "imagen" && (
              <div className="flex h-full items-center justify-center p-4">
                <img src={preview.url} alt={preview.nombre} className="max-h-full max-w-full object-contain" />
              </div>
            )}
            {preview?.tipo === "pdf" && (
              <iframe
                src={`${preview.url}#toolbar=1&view=FitH`}
                title={preview.nombre}
                className="h-full w-full border-0"
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}