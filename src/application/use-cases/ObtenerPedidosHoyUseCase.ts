import { PedidoRepository } from "../../domain/repositories/PedidoRepository";

export class ObtenerPedidosHoyUseCase {

  constructor(private pedidoRepo: PedidoRepository) {}

  async execute() {

    const hoy = new Date();

    return this.pedidoRepo.obtenerPorFecha(hoy);

  }

}