import fabricantes from './fabricantes'
import tipoActivos from './tipo-activos'
import modelos from './modelos'
import sistemasOperativos from './sistemas-operativos'
import antivirus from './antivirus'
import equipos from './equipos'
import asignaciones from './asignaciones'
import evidencias from './evidencias'
import actas from './actas'
import firmasUsuarios from './firmas-usuarios'
const inventario = {
    fabricantes: Object.assign(fabricantes, fabricantes),
tipoActivos: Object.assign(tipoActivos, tipoActivos),
modelos: Object.assign(modelos, modelos),
sistemasOperativos: Object.assign(sistemasOperativos, sistemasOperativos),
antivirus: Object.assign(antivirus, antivirus),
equipos: Object.assign(equipos, equipos),
asignaciones: Object.assign(asignaciones, asignaciones),
evidencias: Object.assign(evidencias, evidencias),
actas: Object.assign(actas, actas),
firmasUsuarios: Object.assign(firmasUsuarios, firmasUsuarios),
}

export default inventario