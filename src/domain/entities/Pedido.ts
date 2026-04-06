// domain/entities/Pedido.ts

export type EstadoPedido =
  | 'ACTIVO'
  | 'PENDIENTE_CAMBIO'
  | 'CANCELADO';

export class Pedido {
  constructor(
    public readonly id: number | null,
    public readonly idUsuario: number,
    public readonly area: string,
    public readonly fecha: Date,
    public desayunos: number,
    public comidas: number,
    public estado: EstadoPedido = 'ACTIVO'
  ) {}
  
  validarCantidades() {
    if (this.desayunos < 0 || this.desayunos > 300) {
      throw new Error('Desayunos fuera de rango');
    }

    if (this.comidas < 0 || this.comidas > 300) {
      throw new Error('Comidas fuera de rango');
    }
  }

  cancelar() {
    this.estado = 'CANCELADO';
  }
}