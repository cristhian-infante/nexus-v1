import UsuariosController from './UsuariosController'
import RoleController from './RoleController'
const Seguridad = {
    UsuariosController: Object.assign(UsuariosController, UsuariosController),
RoleController: Object.assign(RoleController, RoleController),
}

export default Seguridad