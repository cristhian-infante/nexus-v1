import TicketController from './TicketController'
import ReporteController from './ReporteController'
import CatalogoController from './CatalogoController'
const Tickets = {
    TicketController: Object.assign(TicketController, TicketController),
ReporteController: Object.assign(ReporteController, ReporteController),
CatalogoController: Object.assign(CatalogoController, CatalogoController),
}

export default Tickets