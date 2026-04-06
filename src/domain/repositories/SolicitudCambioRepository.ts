// src/domain/repositories/SolicitudCambioRepository.ts
import { SolicitudCambio } from '../entities/SolicitudCambio';

export interface SolicitudCambioRepository {
  crear(solicitud: SolicitudCambio): Promise<void>;
  obtenerPendientes(): Promise<any[]>;
  obtenerPorId(id: number): Promise<SolicitudCambio | null>;
  aprobar(id: number): Promise<void>;
  rechazar(id: number): Promise<void>;
}