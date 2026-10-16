import UsuariosController from './UsuariosController'
import SincronizacionEntraController from './SincronizacionEntraController'
import RoleController from './RoleController'
const Seguridad = {
    UsuariosController: Object.assign(UsuariosController, UsuariosController),
SincronizacionEntraController: Object.assign(SincronizacionEntraController, SincronizacionEntraController),
RoleController: Object.assign(RoleController, RoleController),
}

export default Seguridad