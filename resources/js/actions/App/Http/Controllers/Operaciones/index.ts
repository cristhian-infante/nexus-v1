import VacacionesController from './VacacionesController'
import TipoCambioController from './TipoCambioController'
import CompraController from './CompraController'
const Operaciones = {
    VacacionesController: Object.assign(VacacionesController, VacacionesController),
TipoCambioController: Object.assign(TipoCambioController, TipoCambioController),
CompraController: Object.assign(CompraController, CompraController),
}

export default Operaciones