import { MenuRepository } from '../../domain/repositories/MenuRepository';

export class ObtenerMenuActualUseCase {

  constructor(private menuRepo: MenuRepository) {}

  async execute() {
    return await this.menuRepo.obtenerActual();
  }
}