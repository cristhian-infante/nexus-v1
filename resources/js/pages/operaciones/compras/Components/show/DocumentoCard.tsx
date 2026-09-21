// pages/operaciones/compras/Components/show/DocumentoCard.tsx

import { useMemo, useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CardIcon } from "@/components/ui/card-icon";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  FileText,
  Download,
  Eye,
  Image as ImageIcon,
  FileX,
  File,
} from "lucide-react";
import { Compra } from "../../types/compra";

interface Props {
  compra: Compra;
}

const UPLOADS_URL = import.meta.env.VITE_UPLOADS_URL || "/uploads";

type TipoArchivo = "pdf" | "imagen" | "otro";

function detectarTipo(path: string): TipoArchivo {
  const ext = path.split(".").pop()?.toLowerCase() ?? "";
  if (ext === "pdf") return "pdf";
  if (["jpg", "jpeg", "png", "webp", "gif"].includes(ext)) return "imagen";
  return "otro";
}

export function DocumentoCard({ compra }: Props) {
  const [open, setOpen] = useState(false);

  const path = compra.documento_path;
  const hasDoc = !!path;
  const nombre =
    compra.documento_nombre_original ??
    compra.documento_path?.split("/").pop() ??
    "documento";

  const { url, tipo } = useMemo(() => {
    if (!path) return { url: "", tipo: "otro" as TipoArchivo };
    return { url: `${UPLOADS_URL}/${path}`, tipo: detectarTipo(path) };
  }, [path]);

  const FileIcon = tipo === "imagen" ? ImageIcon : FileText;

  return (
    <>
      <Card className="h-full">
        <CardHeader className="pb-3">
          <CardIcon icon={File} title="Documento" description="Comprobante adjunto" />
        </CardHeader>

        <CardContent>
          {!hasDoc ? (
            <div className="flex flex-col items-center justify-center gap-2 rounded-md border border-dashed py-10 text-center">
              <FileX className="size-8 text-muted-foreground/40" />
              <div>
                <p className="text-sm font-medium">Sin documento adjunto</p>
                <p className="text-xs text-muted-foreground">
                  Aún no se ha subido ningún comprobante.
                </p>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between gap-3 rounded-lg border bg-muted/20 p-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <FileIcon className="size-5" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium" title={nombre}>
                    {nombre}
                  </p>
                  <p className="text-xs uppercase text-muted-foreground">
                    {tipo === "otro" ? "archivo" : tipo}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                {tipo !== "otro" && (
                  <Button variant="ghost" size="sm" onClick={() => setOpen(true)}>
                    <Eye className="mr-2 size-4" />
                    Ver
                  </Button>
                )}
                <a href={url} download={nombre} target="_blank" rel="noopener noreferrer">
                  <Button variant="ghost" size="sm">
                    <Download className="mr-2 size-4" />
                    Descargar
                  </Button>
                </a>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="flex h-[85vh] w-full max-w-4xl flex-col p-0">
          <DialogHeader className="border-b px-4 py-3">
            <DialogTitle className="truncate text-sm">{nombre}</DialogTitle>
          </DialogHeader>
          <div className="min-h-0 flex-1 bg-muted/30">
            {tipo === "imagen" && (
              <div className="flex h-full items-center justify-center p-4">
                <img src={url} alt={nombre} className="max-h-full max-w-full object-contain" />
              </div>
            )}
            {tipo === "pdf" && (
              <iframe
                src={`${url}#toolbar=1&view=FitH`}
                title={nombre}
                className="h-full w-full border-0"
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}