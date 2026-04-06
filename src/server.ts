import express from 'express';
import { env } from './config/env';

import { MySqlPedidoRepository } from './infrastructure/repositories/MySqlPedidoRepository';
import { MySqlConfiguracionRepository } from './infrastructure/repositories/MySqlConfiguracionRepository';
import { PedidoRepositoryProxy } from './infrastructure/repositories/PedidoRepositoryProxy';
import { SimpleEventBus } from './infrastructure/events/SimpleEventBus';

import { CrearPedidoUseCase } from './application/use-cases/CrearPedidoUseCase';
import { ObtenerPedidoHoyPorUsuarioUseCase } from './application/use-cases/ObtenerPedidoHoyPorUsuarioUseCase';
import { BloquearAppUseCase } from './application/use-cases/BloquearAppUseCase';
import { DesbloquearAppUseCase } from './application/use-cases/DesbloquearAppUseCase';
import { ObtenerEstadoAppUseCase } from './application/use-cases/ObtenerEstadoAppUseCase';

import { PedidoController } from './interfaces/controllers/PedidoController';
import { AdminController } from './interfaces/controllers/AdminController';

import { ObtenerPedidosPorFechaUseCase } from './application/use-cases/ObtenerPedidosPorFechaUseCase';
import { ObtenerPedidosHoyUseCase } from './application/use-cases/ObtenerPedidosHoyUseCase';

import { MySqlUsuarioRepository } from './infrastructure/repositories/MySqlUsuarioRepository';
import { MySqlAdminRepository } from './infrastructure/repositories/MySqlAdminRepository';
import { MySqlMenuRepository } from './infrastructure/repositories/MySqlMenuRepository';

import { ObtenerUsuariosUseCase } from './application/use-cases/ObtenerUsuariosUseCase';
import { ObtenerUsuarioPorIdUseCase } from './application/use-cases/ObtenerUsuarioPorIdUseCase';

import { MenuController } from './interfaces/controllers/MenuController';
import { CrearMenuUseCase } from './application/use-cases/CrearMenuUseCase';
import { ActualizarMenuUseCase } from './application/use-cases/ActualizarMenuUseCase';
import { EliminarMenuUseCase } from './application/use-cases/EliminarMenuUseCase';
import { ObtenerMenuActualUseCase } from './application/use-cases/ObtenerMenuActualUseCase';

import { MySqlSolicitudCambioRepository } from './infrastructure/repositories/MySqlSolicitudCambioRepository';
import { SolicitudController } from './interfaces/controllers/SolicitudController';
import { CrearSolicitudCambioUseCase } from './application/use-cases/CrearSolicitudCambioUseCase';
import { ObtenerSolicitudesPendientesUseCase } from './application/use-cases/ObtenerSolicitudesPendientesUseCase';
import { AprobarSolicitudUseCase } from './application/use-cases/AprobarSolicitudUseCase';
import { RechazarSolicitudUseCase } from './application/use-cases/RechazarSolicitudUseCase';

import { UsuarioController } from './interfaces/controllers/UsuarioController';

import { ValidarPinAdminUseCase } from './application/use-cases/ValidarPinAdminUseCase';
import { ActualizarPinUseCase } from './application/use-cases/ActualizarPinUseCase';
import { GenerarPinPruebaUseCase } from './application/use-cases/GenerarPinPruebaUseCase';
import cors from "cors";

const app = express();
app.use(express.json());


app.use(cors());

/* Infraestructura */
const eventBus = new SimpleEventBus();
const pedidoRepo = new MySqlPedidoRepository();
const configRepo = new MySqlConfiguracionRepository();
const usuarioRepo = new MySqlUsuarioRepository();
const adminRepo = new MySqlAdminRepository();
const menuRepo = new MySqlMenuRepository();
const solicitudRepo = new MySqlSolicitudCambioRepository();


/* Proxy */
const pedidoProxy = new PedidoRepositoryProxy(
  pedidoRepo,
  configRepo
);

/* Use Cases */
const obtenerPedidoHoyUC = new ObtenerPedidoHoyPorUsuarioUseCase(pedidoProxy);
const crearPedidoUC = new CrearPedidoUseCase(pedidoProxy, eventBus);
const bloquearUC = new BloquearAppUseCase(configRepo);
const desbloquearUC = new DesbloquearAppUseCase(configRepo);
const estadoUC = new ObtenerEstadoAppUseCase(configRepo);
const obtenerPedidosUC = new ObtenerPedidosPorFechaUseCase(pedidoProxy);
const obtenerPedidosHoyUC = new ObtenerPedidosHoyUseCase(pedidoProxy);
const obtenerUsuariosUC =
  new ObtenerUsuariosUseCase(usuarioRepo);

const obtenerUsuarioPorIdUC =
  new ObtenerUsuarioPorIdUseCase(usuarioRepo);

const validarPinUC =
  new ValidarPinAdminUseCase(adminRepo);

const actualizarPinUC =
  new ActualizarPinUseCase(adminRepo);

const generarPinUC =
  new GenerarPinPruebaUseCase(adminRepo);

const crearMenuUC = new CrearMenuUseCase(menuRepo);
const actualizarMenuUC = new ActualizarMenuUseCase(menuRepo);
const eliminarMenuUC = new EliminarMenuUseCase(menuRepo);
const obtenerMenuUC = new ObtenerMenuActualUseCase(menuRepo);

const crearSolicitudUC    = new CrearSolicitudCambioUseCase(solicitudRepo, pedidoRepo);
const obtenerSolicitudUC  = new ObtenerSolicitudesPendientesUseCase(solicitudRepo);
const aprobarSolicitudUC  = new AprobarSolicitudUseCase(solicitudRepo);
const rechazarSolicitudUC = new RechazarSolicitudUseCase(solicitudRepo);

/* Controllers */
const pedidoController = new PedidoController(
  crearPedidoUC,
  obtenerPedidosUC,
  obtenerPedidosHoyUC,
  obtenerPedidoHoyUC
);

const adminController = new AdminController(
  bloquearUC,
  desbloquearUC,
  estadoUC,
  validarPinUC,
  actualizarPinUC,
  generarPinUC
);

const usuarioController = new UsuarioController(
  obtenerUsuariosUC,
  obtenerUsuarioPorIdUC
);

const menuController = new MenuController(
  crearMenuUC,
  actualizarMenuUC,
  eliminarMenuUC,
  obtenerMenuUC
);

const solicitudController = new SolicitudController(
  crearSolicitudUC,
  obtenerSolicitudUC,
  aprobarSolicitudUC,
  rechazarSolicitudUC
);

/* Rutas */
app.post('/pedidos', pedidoController.crear);

app.post('/admin/bloquear', adminController.bloquear);
app.post('/admin/desbloquear', adminController.desbloquear);
app.get('/admin/estado', adminController.estado);

app.get('/admin/pedidos', pedidoController.obtenerPorFecha);
app.get('/admin/pedidos/hoy', pedidoController.obtenerHoy);
app.get('/admin/pedidos/hoy/excel', pedidoController.exportarExcelHoy);
app.get('/admin/pedidos/hoy/pdf', pedidoController.exportarPdfHoy);
app.get('/pedidos/hoy', pedidoController.obtenerMiPedidoHoy);

app.get('/usuarios', usuarioController.obtenerUsuarios);
app.get('/usuarios/:id', usuarioController.obtenerUsuarioPorId);

app.post('/admin/login', adminController.login);

app.post('/admin/pin', adminController.actualizarPin);

app.get('/admin/menu/actual',   menuController.obtenerActual);
app.post('/admin/menu',         menuController.crear);
app.put('/admin/menu/:id',      menuController.actualizar);
app.delete('/admin/menu/:id',   menuController.eliminar);   

app.post('/solicitudes',              solicitudController.crear);
app.get('/admin/solicitudes',         solicitudController.obtenerPendientes);
app.patch('/admin/solicitudes/:id/aprobar',  solicitudController.aprobar);
app.patch('/admin/solicitudes/:id/rechazar', solicitudController.rechazar);

/* solo desarrollo */
app.post('/admin/pin/generar', adminController.generarPinPrueba);

app.listen(env.port, () => {
  console.log(`Servidor corriendo en puerto ${env.port}`);
});