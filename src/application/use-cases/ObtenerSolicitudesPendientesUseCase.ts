// src/application/use-cases/ObtenerSolicitudesPendientesUseCase.ts
import { SolicitudCambioRepository } from '../../domain/repositories/SolicitudCambioRepository';

export class ObtenerSolicitudesPendientesUseCase {
  constructor(private repo: SolicitudCambioRepository) {}
  async execute() { return this.repo.obtenerPendientes(); }
}