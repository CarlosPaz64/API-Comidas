// domain/entities/MenuSemanal.ts

export class MenuSemanal {
  constructor(
    public readonly id: number | null,
    public fechaInicio: Date,
    public lunesDesayuno?: string,
    public lunesComida?: string,
    public martesDesayuno?: string,
    public martesComida?: string,
    public miercolesDesayuno?: string,
    public miercolesComida?: string,
    public juevesDesayuno?: string,
    public juevesComida?: string,
    public viernesDesayuno?: string,
    public viernesComida?: string,
    public sabadoComida?: string,
    public domingoComida?: string
  ) {}
}