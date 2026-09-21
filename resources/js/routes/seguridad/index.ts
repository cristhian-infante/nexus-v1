import usuarios from './usuarios'
import personas from './personas'
import roles from './roles'
const seguridad = {
    usuarios: Object.assign(usuarios, usuarios),
personas: Object.assign(personas, personas),
roles: Object.assign(roles, roles),
}

export default seguridad