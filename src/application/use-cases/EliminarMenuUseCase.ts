import { MenuRepository } from '../../domain/repositories/MenuRepository';

export class EliminarMenuUseCase {

  constructor(private menuRepo: MenuRepository) {}

  async execute(id: number) {
    await this.menuRepo.eliminar(id);
  }
}