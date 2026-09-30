import tickets from './tickets'
import solicitudes from './solicitudes'
import reportes from './reportes'
import catalogos from './catalogos'
const soporte = {
    tickets: Object.assign(tickets, tickets),
solicitudes: Object.assign(solicitudes, solicitudes),
reportes: Object.assign(reportes, reportes),
catalogos: Object.assign(catalogos, catalogos),
}

export default soporte