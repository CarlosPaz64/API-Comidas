// src/infrastructure/repositories/PedidoRepositoryProxy.ts
import { PedidoRepository } from '../../domain/repositories/PedidoRepository';
import { Pedido } from '../../domain/entities/Pedido';
import { ConfiguracionRepository } from '../../domain/repositories/ConfiguracionRepository';

export class PedidoRepositoryProxy implements PedidoRepository {

  constructor(
    private readonly realRepo: PedidoRepository,
    private readonly configRepo: ConfiguracionRepository
  ) {}

  private async validarBloqueo() {
    const bloqueada = await this.configRepo.obtener('app_bloqueada');
    if (bloqueada === 'true') {
      throw new Error('La aplicación está bloqueada por administración');
    }
  }

  async crear(pedido: Pedido): Promise<number> { // ← void → number
    await this.validarBloqueo();
    return this.realRepo.crear(pedido); // ← propaga el insertId
  }

  async actualizar(pedido: Pedido): Promise<void> {
    await this.validarBloqueo();
    return this.realRepo.actualizar(pedido);
  }

  async obtenerPorAreaYFecha(idUsuario: number, fecha: Date) {
    return this.realRepo.obtenerPorAreaYFecha(idUsuario, fecha);
  }

  async obtenerPorFecha(fecha: Date) {
    return this.realRepo.obtenerPorFecha(fecha);
  }

async obtenerPedidoPorUsuarioYFecha(idUsuario: number, fecha: string) {
  return this.realRepo.obtenerPedidoPorUsuarioYFecha(idUsuario, fecha);
}
async obtenerPedidoPorId(id: number) {
  return this.realRepo.obtenerPedidoPorId(id);
}

}