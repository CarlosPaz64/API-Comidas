// src/domain/entities/SolicitudCambio.ts
export class SolicitudCambio {
  constructor(
    public readonly id: number | null,
    public readonly idPedido: number,
    public readonly nuevosDesayunos: number,
    public readonly nuevasComidas: number,
    public readonly aprobado: boolean | null, // null = pendiente
    public readonly creadoEn?: Date
  ) {}
}