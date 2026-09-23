// resources/js/pages/inventario/equipos/components/etiquetas/imprimir-etiquetas.tsx
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { EtiquetaEquipo, type EquipoEtiqueta, type TamanoEtiqueta } from './EtiquetaEquipo';

/**
 * Imprime las etiquetas desde un iframe oculto: window.print() de la página imprimiría toda la app
 * (sidebar, tabla, modal). El iframe contiene solo las etiquetas, copia los estilos de la app
 * (Tailwind) y define @page con el tamaño de la etiqueta, una por hoja.
 */
export async function imprimirEtiquetas(equipos: EquipoEtiqueta[], tamano: TamanoEtiqueta): Promise<void> {
    const iframe = document.createElement('iframe');
    iframe.setAttribute('aria-hidden', 'true');
    Object.assign(iframe.style, { position: 'fixed', right: '0', bottom: '0', width: '0', height: '0', border: '0' });
    document.body.appendChild(iframe);

    const doc = iframe.contentDocument!;
    const win = iframe.contentWindow!;
    doc.open();
    doc.write('<!doctype html><html><head><meta charset="utf-8"><title>Etiquetas</title></head><body></body></html>');
    doc.close();

    // Estilos de la app: <link> en producción, <style> inyectados por Vite en desarrollo
    document.querySelectorAll('link[rel="stylesheet"], style').forEach((nodo) => {
        doc.head.appendChild(nodo.cloneNode(true));
    });
    const estiloPagina = doc.createElement('style');
    estiloPagina.textContent = `
        @page { size: ${tamano.ancho}mm ${tamano.alto}mm; margin: 0; }
        html, body { margin: 0; padding: 0; background: #fff; }
        * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
        .etiqueta { break-after: page; page-break-after: always; }
        .etiqueta:last-child { break-after: auto; page-break-after: auto; }
    `;
    doc.head.appendChild(estiloPagina);

    // Las etiquetas deben ser hermanas directas para que funcione el salto de página
    const contenedor = doc.createElement('div');
    doc.body.appendChild(contenedor);
    const root = createRoot(contenedor);
    flushSync(() => {
        root.render(
            <>
                {equipos.map((equipo) => (
                    <EtiquetaEquipo key={equipo.etiqueta} equipo={equipo} tamano={tamano} />
                ))}
            </>,
        );
    });

    // Esperar estilos, fuentes y logos antes de abrir el diálogo de impresión
    const recursos = [
        ...Array.from(doc.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]')),
        ...Array.from(doc.images),
    ].map(
        (el) =>
            new Promise<void>((resolve) => {
                if (el instanceof HTMLImageElement && el.complete) return resolve();
                el.addEventListener('load', () => resolve(), { once: true });
                el.addEventListener('error', () => resolve(), { once: true });
                setTimeout(resolve, 3000); // no bloquear la impresión si un logo no carga
            }),
    );
    await Promise.all(recursos);
    await doc.fonts?.ready;

    let limpiado = false;
    const limpiar = () => {
        if (limpiado) return;
        limpiado = true;
        root.unmount();
        iframe.remove();
    };
    win.addEventListener('afterprint', () => setTimeout(limpiar, 0), { once: true });
    setTimeout(limpiar, 60_000); // por si el navegador no dispara afterprint

    win.focus();
    win.print();
}
