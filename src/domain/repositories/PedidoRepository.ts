// domain/repositories/PedidoRepository.ts

import { Pedido } from '../entities/Pedido';

export interface PedidoRepository {
  crear(pedido: Pedido): Promise<number>;
  actualizar(pedido: Pedido): Promise<void>;
  obtenerPorAreaYFecha(
    idUsuario: number,
    fecha: Date
  ): Promise<Pedido | null>;
  obtenerPorFecha(fecha: Date | string): Promise<Pedido[]>;
  obtenerPedidoPorUsuarioYFecha(idUsuario: number, fecha: string): Promise<any | null>;
  obtenerPedidoPorId(id: number): Promise<any | null>;
}