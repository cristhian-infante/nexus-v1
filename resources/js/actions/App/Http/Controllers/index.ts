import UploadController from './UploadController'
import Auth from './Auth'
import DashboardController from './DashboardController'
import NotificacionController from './NotificacionController'
import Seguridad from './Seguridad'
import Organizacion from './Organizacion'
import Inventario from './Inventario'
import Actas from './Actas'
import Operaciones from './Operaciones'
import Software from './Software'
import Tickets from './Tickets'
import Solicitudes from './Solicitudes'
import Settings from './Settings'
const Controllers = {
    UploadController: Object.assign(UploadController, UploadController),
Auth: Object.assign(Auth, Auth),
DashboardController: Object.assign(DashboardController, DashboardController),
NotificacionController: Object.assign(NotificacionController, NotificacionController),
Seguridad: Object.assign(Seguridad, Seguridad),
Organizacion: Object.assign(Organizacion, Organizacion),
Inventario: Object.assign(Inventario, Inventario),
Actas: Object.assign(Actas, Actas),
Operaciones: Object.assign(Operaciones, Operaciones),
Software: Object.assign(Software, Software),
Tickets: Object.assign(Tickets, Tickets),
Solicitudes: Object.assign(Solicitudes, Solicitudes),
Settings: Object.assign(Settings, Settings),
}

export default Controllers