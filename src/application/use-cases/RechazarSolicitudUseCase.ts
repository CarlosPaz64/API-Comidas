// src/application/use-cases/RechazarSolicitudUseCase.ts
import { SolicitudCambioRepository } from '../../domain/repositories/SolicitudCambioRepository';

export class RechazarSolicitudUseCase {
  constructor(private repo: SolicitudCambioRepository) {}
  async execute(id: number) { return this.repo.rechazar(id); }
}