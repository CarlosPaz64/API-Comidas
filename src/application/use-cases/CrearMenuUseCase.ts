import { MenuRepository } from '../../domain/repositories/MenuRepository';
import { MenuSemanal } from '../../domain/entities/MenuSemanal';

export class CrearMenuUseCase {

  constructor(private menuRepo: MenuRepository) {}

  async execute(data: any) {

    const menu = new MenuSemanal(
      null,
      new Date(data.fechaInicio),
      data.lunesDesayuno,
      data.lunesComida,
      data.martesDesayuno,
      data.martesComida,
      data.miercolesDesayuno,
      data.miercolesComida,
      data.juevesDesayuno,
      data.juevesComida,
      data.viernesDesayuno,
      data.viernesComida,
      data.sabadoComida,
      data.domingoComida
    );

    await this.menuRepo.crear(menu);
  }
}