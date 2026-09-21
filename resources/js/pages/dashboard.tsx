// import { Head } from '@inertiajs/react';
// import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
// import { dashboard } from '@/routes';

// export default function Dashboard() {
//     return (
//         <>
//             <Head title="Dashboard" />
//             <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
//                 <div className="grid auto-rows-min gap-4 md:grid-cols-3">
//                     <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
//                         <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
//                     </div>
//                     <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
//                         <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
//                     </div>
//                     <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
//                         <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
//                     </div>
//                 </div>
//                 <div className="relative min-h-[100vh] flex-1 overflow-hidden rounded-xl border border-sidebar-border/70 md:min-h-min dark:border-sidebar-border">
//                     <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
//                 </div>
//             </div>
//         </>
//     );
// }

// Dashboard.layout = {
//     breadcrumbs: [
//         {
//             title: 'Dashboard',
//             href: dashboard(),
//         },
//     ],
// };


// resources/js/pages/dashboard.tsx
// import { Head, Link } from '@inertiajs/react';
// import { dashboard } from '@/routes';
// import {
//     Smartphone,
//     Laptop,
//     Monitor,
//     Printer,
//     Server,
//     Tablet,
//     ChevronRight,
//     Calendar,
//     Building2,
//     Package,
//     CheckCircle,
//     AlertCircle,
//     Clock,
//     User,
//     Mail,
//     Briefcase
// } from 'lucide-react';
// import { Badge } from '@/components/ui/badge';
// import { Button } from '@/components/ui/button';
// import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
// import { cn } from '@/lib/utils';
// import { useState } from 'react';
// import inventario from '@/routes/inventario';

// interface Asignacion {
//     id: number;
//     equipo: {
//         id: number;
//         etiqueta: string;
//         estado: string;
//         numero_serie: string | null;
//         color: string | null;
//         tipo_activo: { nombre: string } | null;
//         fabricante: { nombre: string } | null;
//         modelo: { nombre: string } | null;
//         sistema_operativo: { nombre: string } | null;
//         empresa: { razon_social: string };
//         sede: { nombre: string };
//     };
//     persona: {
//         id: number;
//         nombres: string;
//         apellidos: string;
//         correo: string;
//     };
//     asignado_en: string;
//     motivo: string | null;
// }

// interface DashboardProps {
//     asignaciones: Asignacion[];
//     estadisticas: {
//         total_equipos: number;
//         equipos_activos: number;
//         equipos_mantenimiento: number;
//         tipos_equipos: Record<string, number>;
//     };
//     usuario: {
//         id: number;
//         nombres: string;
//         apellidos: string;
//         nombre_completo: string;
//         correo: string;
//         cargo: string | null;
//     } | null;
// }

// // Helper para obtener icono según tipo
// const getTipoIcon = (tipo: string) => {
//     const tipoLower = tipo?.toLowerCase() || '';
//     if (tipoLower.includes('smartphone') || tipoLower.includes('telefono') || tipoLower.includes('celular')) {
//         return Smartphone;
//     }
//     if (tipoLower.includes('laptop') || tipoLower.includes('notebook') || tipoLower.includes('portatil')) {
//         return Laptop;
//     }
//     if (tipoLower.includes('tablet')) {
//         return Tablet;
//     }
//     if (tipoLower.includes('pc') || tipoLower.includes('computador') || tipoLower.includes('desktop')) {
//         return Monitor;
//     }
//     if (tipoLower.includes('impresora') || tipoLower.includes('printer')) {
//         return Printer;
//     }
//     if (tipoLower.includes('servidor') || tipoLower.includes('server')) {
//         return Server;
//     }
//     return Monitor;
// };

// // Helper para colores de estado
// const getEstadoColor = (estado: string) => {
//     const e = estado?.toUpperCase() || '';
//     if (['ACTIVO', 'EN USO', 'DISPONIBLE'].includes(e)) {
//         return 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-800';
//     }
//     if (['INACTIVO', 'INOPERATIVO', 'BAJA'].includes(e)) {
//         return 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/30 dark:text-red-400 dark:border-red-800';
//     }
//     if (['RESERVADO', 'MANTENIMIENTO'].includes(e)) {
//         return 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-800';
//     }
//     return 'bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-800/50 dark:text-gray-400 dark:border-gray-700';
// };

// // Helper para formato de fecha
// const formatDate = (date: string) => {
//     return new Date(date).toLocaleDateString('es-PE', {
//         year: 'numeric',
//         month: 'long',
//         day: 'numeric',
//         hour: '2-digit',
//         minute: '2-digit'
//     });
// };

// // Componente para el resumen de estadísticas
// const StatsCards = ({ estadisticas }: { estadisticas: DashboardProps['estadisticas'] }) => {
//     const stats = [
//         {
//             title: 'Equipos Asignados',
//             value: estadisticas.total_equipos,
//             icon: Package,
//             color: 'bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400',
//         },
//         {
//             title: 'Equipos Activos',
//             value: estadisticas.equipos_activos,
//             icon: CheckCircle,
//             color: 'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400',
//         },
//         {
//             title: 'En Mantenimiento',
//             value: estadisticas.equipos_mantenimiento,
//             icon: AlertCircle,
//             color: 'bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400',
//         },
//     ];

//     return (
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
//             {stats.map((stat) => {
//                 const Icon = stat.icon;
//                 return (
//                     <Card key={stat.title} className="shadow-sm hover:shadow-md transition-shadow">
//                         <CardContent className="p-4 flex items-center gap-4">
//                             <div className={cn("p-3 rounded-xl", stat.color)}>
//                                 <Icon className="h-6 w-6" />
//                             </div>
//                             <div>
//                                 <p className="text-sm text-muted-foreground">{stat.title}</p>
//                                 <p className="text-2xl font-bold">{stat.value}</p>
//                             </div>
//                         </CardContent>
//                     </Card>
//                 );
//             })}
//         </div>
//     );
// };

// // Componente para la información del usuario
// const UserProfile = ({ usuario }: { usuario: DashboardProps['usuario'] }) => {
//     if (!usuario) return null;

//     return (
//         <Card className="shadow-sm">
//             <CardContent className="p-4">
//                 <div className="flex items-center gap-4">
//                     <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-xl">
//                         {usuario.nombres?.[0]}{usuario.apellidos?.[0]}
//                     </div>
//                     <div>
//                         <h3 className="font-semibold text-lg">{usuario.nombre_completo}</h3>
//                         <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
//                             {usuario.cargo && (
//                                 <span className="flex items-center gap-1">
//                                     <Briefcase className="h-3.5 w-3.5" />
//                                     {usuario.cargo}
//                                 </span>
//                             )}
//                             <span className="flex items-center gap-1">
//                                 <Mail className="h-3.5 w-3.5" />
//                                 {usuario.correo}
//                             </span>
//                         </div>
//                     </div>
//                 </div>
//             </CardContent>
//         </Card>
//     );
// };

// // Componente para la lista de equipos
// const EquiposList = ({ asignaciones }: { asignaciones: Asignacion[] }) => {
//     const [expandedEquipo, setExpandedEquipo] = useState<number | null>(null);

//     if (asignaciones.length === 0) {
//         return (
//             <Card className="shadow-sm">
//                 <CardContent className="p-8 text-center">
//                     <Package className="h-12 w-12 mx-auto text-muted-foreground/50 mb-3" />
//                     <p className="text-muted-foreground">No tienes equipos asignados actualmente</p>
//                 </CardContent>
//             </Card>
//         );
//     }

//     return (
//         <div className="space-y-4">
//             {asignaciones.map((asignacion) => {
//                 const equipo = asignacion.equipo;
//                 const Icon = getTipoIcon(equipo.tipo_activo?.nombre || '');
//                 const isExpanded = expandedEquipo === asignacion.id;

//                 return (
//                     <Card
//                         key={asignacion.id}
//                         className={cn(
//                             "shadow-sm hover:shadow-md transition-all",
//                             isExpanded && "ring-1 ring-primary/20"
//                         )}
//                     >
//                         <CardContent className="p-4">
//                             {/* Header de la card */}
//                             <div className="flex items-start justify-between gap-4">
//                                 <div
//                                     className="flex-1 min-w-0 cursor-pointer"
//                                     onClick={() => setExpandedEquipo(isExpanded ? null : asignacion.id)}
//                                 >
//                                     <div className="flex items-center gap-3">
//                                         <div className="p-2 rounded-lg bg-muted/50">
//                                             <Icon className="h-5 w-5 text-muted-foreground" />
//                                         </div>
//                                         <div>
//                                             <h4 className="font-semibold truncate">{equipo.etiqueta}</h4>
//                                             <p className="text-sm text-muted-foreground truncate">
//                                                 {equipo.tipo_activo?.nombre || 'Sin tipo'} • {equipo.fabricante?.nombre || 'Sin fabricante'}
//                                             </p>
//                                         </div>
//                                     </div>
//                                 </div>
//                                 <Badge className={cn("text-[10px] px-2.5 py-0.5 h-5 font-medium", getEstadoColor(equipo.estado))}>
//                                     {equipo.estado}
//                                 </Badge>
//                             </div>

//                             {/* Detalles expandibles */}
//                             {isExpanded && (
//                                 <div className="mt-4 pt-4 border-t space-y-3 animate-in slide-in-from-top-2 duration-200">
//                                     <div className="grid grid-cols-2 gap-3">
//                                         <div>
//                                             <p className="text-xs text-muted-foreground">Modelo</p>
//                                             <p className="font-medium text-sm">{equipo.modelo?.nombre || '-'}</p>
//                                         </div>
//                                         <div>
//                                             <p className="text-xs text-muted-foreground">Número de Serie</p>
//                                             <p className="font-medium text-sm">{equipo.numero_serie || '-'}</p>
//                                         </div>
//                                         <div>
//                                             <p className="text-xs text-muted-foreground">Color</p>
//                                             <p className="font-medium text-sm flex items-center gap-2">
//                                                 {equipo.color || '-'}
//                                                 {equipo.color && (
//                                                     <span
//                                                         className="w-3 h-3 rounded-full border"
//                                                         style={{ backgroundColor: equipo.color.toLowerCase() }}
//                                                     />
//                                                 )}
//                                             </p>
//                                         </div>
//                                         <div>
//                                             <p className="text-xs text-muted-foreground">Sede</p>
//                                             <p className="font-medium text-sm">{equipo.sede?.nombre || '-'}</p>
//                                         </div>
//                                     </div>

//                                     <div className="bg-muted/30 rounded-lg p-3">
//                                         <p className="text-xs text-muted-foreground flex items-center gap-1">
//                                             <Calendar className="h-3 w-3" />
//                                             Asignado desde: {formatDate(asignacion.asignado_en)}
//                                         </p>
//                                         {asignacion.motivo && (
//                                             <p className="text-xs text-muted-foreground mt-1">
//                                                 Motivo: {asignacion.motivo}
//                                             </p>
//                                         )}
//                                     </div>

//                                     <div className="flex gap-2 pt-1">
//                                         <Button asChild size="sm" className="flex-1 h-8 text-sm">
//                                             <Link href={inventario.equipos.show(equipo.etiqueta)}>
//                                                 Ver Detalle
//                                                 <ChevronRight className="ml-1.5 h-3.5 w-3.5" />
//                                             </Link>
//                                         </Button>
//                                     </div>
//                                 </div>
//                             )}

//                             {/* Botón expandir */}
//                             <div className="flex justify-center mt-2">
//                                 <Button
//                                     variant="ghost"
//                                     size="sm"
//                                     onClick={() => setExpandedEquipo(isExpanded ? null : asignacion.id)}
//                                     className="h-6 px-2 text-xs text-muted-foreground hover:text-foreground"
//                                 >
//                                     {isExpanded ? 'Ver menos' : 'Ver más'}
//                                     <ChevronRight className={cn(
//                                         "h-3.5 w-3.5 ml-1 transition-transform",
//                                         isExpanded && "rotate-90"
//                                     )} />
//                                 </Button>
//                             </div>
//                         </CardContent>
//                     </Card>
//                 );
//             })}
//         </div>
//     );
// };

// // ============================================================
// // Dashboard Principal
// // ============================================================
// export default function Dashboard({
//     asignaciones = [],
//     estadisticas = { total_equipos: 0, equipos_activos: 0, equipos_mantenimiento: 0, tipos_equipos: {} },
//     usuario = null
// }: DashboardProps) {
//     return (
//         <>
//             <Head title="Dashboard" />
//             <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
//                 {/* Bienvenida */}
//                 <div className="flex items-center justify-between">
//                     <div>
//                         <h1 className="text-2xl font-bold">
//                             {usuario ? `Bienvenido, ${usuario.nombres}` : 'Dashboard'}
//                         </h1>
//                         <p className="text-muted-foreground">
//                             Resumen de tus equipos asignados
//                         </p>
//                     </div>
//                 </div>

//                 {/* Perfil de usuario */}
//                 <UserProfile usuario={usuario} />

//                 {/* Estadísticas */}
//                 <StatsCards estadisticas={estadisticas} />

//                 {/* Tipos de equipos */}
//                 {Object.keys(estadisticas.tipos_equipos).length > 0 && (
//                     <div className="flex flex-wrap gap-2">
//                         {Object.entries(estadisticas.tipos_equipos).map(([tipo, count]) => (
//                             <Badge key={tipo} variant="outline" className="px-3 py-1">
//                                 {tipo}: {count}
//                             </Badge>
//                         ))}
//                     </div>
//                 )}

//                 {/* Lista de equipos asignados */}
//                 <div>
//                     <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
//                         <Package className="h-5 w-5" />
//                         Mis Equipos Asignados
//                         <Badge variant="secondary" className="ml-2">
//                             {asignaciones.length}
//                         </Badge>
//                     </h2>
//                     <EquiposList asignaciones={asignaciones} />
//                 </div>
//             </div>
//         </>
//     );
// }

// // Layout del Dashboard
// Dashboard.layout = {
//     breadcrumbs: [
//         {
//             title: 'Dashboard',
//             href: dashboard(),
//         },
//     ],
// };