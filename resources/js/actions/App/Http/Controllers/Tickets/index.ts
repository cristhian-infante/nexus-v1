import TicketController from './TicketController'
import CatalogoController from './CatalogoController'
const Tickets = {
    TicketController: Object.assign(TicketController, TicketController),
CatalogoController: Object.assign(CatalogoController, CatalogoController),
}

export default Tickets