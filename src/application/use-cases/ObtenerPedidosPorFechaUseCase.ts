import { PedidoRepository } from '../../domain/repositories/PedidoRepository';

export class ObtenerPedidosPorFechaUseCase {

  constructor(private pedidoRepo: PedidoRepository) {}

  async execute(fecha: Date) {
    const pedidos = await this.pedidoRepo.obtenerPorFecha(fecha);

    return pedidos.map(p => ({
      id: p.id,
      idUsuario: p.idUsuario,
      area:      p.area,
      fecha: p.fecha,
      desayunos: p.desayunos,
      comidas: p.comidas,
      estado: p.estado,
      total: p.desayunos + p.comidas
    }));
  }
}