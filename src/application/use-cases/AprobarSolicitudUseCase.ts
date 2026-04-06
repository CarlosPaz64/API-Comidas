// src/application/use-cases/AprobarSolicitudUseCase.ts
import { SolicitudCambioRepository } from '../../domain/repositories/SolicitudCambioRepository';

export class AprobarSolicitudUseCase {
  constructor(private repo: SolicitudCambioRepository) {}
  async execute(id: number) { return this.repo.aprobar(id); }
}