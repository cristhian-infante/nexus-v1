import FabricanteController from './FabricanteController'
import TipoActivoController from './TipoActivoController'
import ModeloController from './ModeloController'
import EquipoController from './EquipoController'
import CalidadDatosController from './CalidadDatosController'
import RevisionMacController from './RevisionMacController'
import VentaController from './VentaController'
import AsignacionController from './AsignacionController'
import EvidenciaController from './EvidenciaController'
import FirmaUsuarioController from './FirmaUsuarioController'
const Inventario = {
    FabricanteController: Object.assign(FabricanteController, FabricanteController),
TipoActivoController: Object.assign(TipoActivoController, TipoActivoController),
ModeloController: Object.assign(ModeloController, ModeloController),
EquipoController: Object.assign(EquipoController, EquipoController),
CalidadDatosController: Object.assign(CalidadDatosController, CalidadDatosController),
RevisionMacController: Object.assign(RevisionMacController, RevisionMacController),
VentaController: Object.assign(VentaController, VentaController),
AsignacionController: Object.assign(AsignacionController, AsignacionController),
EvidenciaController: Object.assign(EvidenciaController, EvidenciaController),
FirmaUsuarioController: Object.assign(FirmaUsuarioController, FirmaUsuarioController),
}

export default Inventario