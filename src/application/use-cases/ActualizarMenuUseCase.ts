import { MenuRepository } from '../../domain/repositories/MenuRepository';
import { MenuSemanal } from '../../domain/entities/MenuSemanal';

export class ActualizarMenuUseCase {

  constructor(private menuRepo: MenuRepository) {}

  async execute(id: number, data: any) {

    const menuExistente = await this.menuRepo.obtenerPorId(id);

    if (!menuExistente) {
      throw new Error('Menú no encontrado');
    }

    const menuActualizado = new MenuSemanal(
      id,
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

    await this.menuRepo.actualizar(menuActualizado);
  }
}