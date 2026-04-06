// src/application/use-cases/ObtenerPedidoHoyPorUsuarioUseCase.ts
import { PedidoRepository } from '../../domain/repositories/PedidoRepository';

export class ObtenerPedidoHoyPorUsuarioUseCase {
  constructor(private pedidoRepo: PedidoRepository) {}
  async execute(idUsuario: number, fecha: string) {
    return this.pedidoRepo.obtenerPedidoPorUsuarioYFecha(idUsuario, fecha);
  }
}