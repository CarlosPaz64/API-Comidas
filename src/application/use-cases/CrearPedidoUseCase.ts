import { Pedido } from '../../domain/entities/Pedido';
import { PedidoRepository } from '../../domain/repositories/PedidoRepository';
import { EventBus } from '../../domain/events/EventBus';

export class CrearPedidoUseCase {

  constructor(
    private pedidoRepo: PedidoRepository,
    private eventBus: EventBus
  ) {}

  async execute(data: {
    idUsuario: number;
    fecha: Date;
    desayunos: number;
    comidas: number;
  }): Promise<number> { // ← ahora retorna el id

    const existente = await this.pedidoRepo.obtenerPorAreaYFecha(
      data.idUsuario,
      data.fecha
    );

    if (existente) {
      throw new Error('Ya existe pedido para esta área en esta fecha');
    }

    const pedido = new Pedido(
      null,
      data.idUsuario,
      '',
      data.fecha,
      data.desayunos,
      data.comidas
    );

    pedido.validarCantidades();

    const insertId = await this.pedidoRepo.crear(pedido); // ← recibe el id

    this.eventBus.publish({
      name: 'pedido.creado',
      occurredOn: new Date(),
      payload: pedido
    });

    return insertId; // ← lo retorna
  }
}