// src/application/use-cases/CrearSolicitudCambioUseCase.ts
import { SolicitudCambio } from '../../domain/entities/SolicitudCambio';
import { SolicitudCambioRepository } from '../../domain/repositories/SolicitudCambioRepository';
import { PedidoRepository } from '../../domain/repositories/PedidoRepository';

export class CrearSolicitudCambioUseCase {
  constructor(
    private solicitudRepo: SolicitudCambioRepository,
    private pedidoRepo: PedidoRepository
  ) {}

  async execute(data: {
    idPedido: number;
    nuevosDesayunos: number;
    nuevasComidas: number;
  }) {
    // Validación usando el método del repositorio, no accediendo al pool directamente
    const pedido = await this.pedidoRepo.obtenerPedidoPorId(data.idPedido);

    if (!pedido) {
      throw new Error('Pedido no encontrado');
    }

    if (pedido.estado === 'CANCELADO') {
      throw new Error('No se puede solicitar cambio en un pedido cancelado');
    }

    if (pedido.estado === 'PENDIENTE_CAMBIO') {
      throw new Error('Ya existe una solicitud de cambio pendiente para este pedido');
    }

    const solicitud = new SolicitudCambio(
      null,
      data.idPedido,
      data.nuevosDesayunos,
      data.nuevasComidas,
      null
    );

    await this.solicitudRepo.crear(solicitud);
  }
}