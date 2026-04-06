import { ConfiguracionRepository } from '../../domain/repositories/ConfiguracionRepository';

export class BloquearAppUseCase {

  constructor(private configRepo: ConfiguracionRepository) {}

  async execute() {
    await this.configRepo.actualizar('app_bloqueada', 'true');
  }
}