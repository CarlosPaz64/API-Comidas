import { ConfiguracionRepository } from '../../domain/repositories/ConfiguracionRepository';

export class DesbloquearAppUseCase {

  constructor(private configRepo: ConfiguracionRepository) {}

  async execute() {
    await this.configRepo.actualizar('app_bloqueada', 'false');
  }
}