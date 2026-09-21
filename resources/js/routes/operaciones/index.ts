import solicitudes from './solicitudes'
import vacaciones from './vacaciones'
import tipoCambio from './tipoCambio'
import compras from './compras'
const operaciones = {
    solicitudes: Object.assign(solicitudes, solicitudes),
vacaciones: Object.assign(vacaciones, vacaciones),
tipoCambio: Object.assign(tipoCambio, tipoCambio),
compras: Object.assign(compras, compras),
}

export default operaciones