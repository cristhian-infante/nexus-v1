import FabricanteController from './FabricanteController'
import TipoActivoController from './TipoActivoController'
import ModeloController from './ModeloController'
import EquipoController from './EquipoController'
import AsignacionController from './AsignacionController'
import EvidenciaController from './EvidenciaController'
import FirmaUsuarioController from './FirmaUsuarioController'
const Inventario = {
    FabricanteController: Object.assign(FabricanteController, FabricanteController),
TipoActivoController: Object.assign(TipoActivoController, TipoActivoController),
ModeloController: Object.assign(ModeloController, ModeloController),
EquipoController: Object.assign(EquipoController, EquipoController),
AsignacionController: Object.assign(AsignacionController, AsignacionController),
EvidenciaController: Object.assign(EvidenciaController, EvidenciaController),
FirmaUsuarioController: Object.assign(FirmaUsuarioController, FirmaUsuarioController),
}

export default Inventario