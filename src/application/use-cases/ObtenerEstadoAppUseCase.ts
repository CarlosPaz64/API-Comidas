import { ConfiguracionRepository } from '../../domain/repositories/ConfiguracionRepository';

export class ObtenerEstadoAppUseCase {

  constructor(private configRepo: ConfiguracionRepository) {}

  async execute(): Promise<boolean> {
    const valor = await this.configRepo.obtener('app_bloqueada');
    return valor === 'true';
  }
}