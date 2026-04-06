import { AdminPin } from "../entities/AdminPin";

export interface AdminRepository {

  obtenerPinHoy(): Promise<AdminPin | null>
  obtenerUltimoPin(): Promise<AdminPin | null>;
  guardarPin(pinHash:string): Promise<void>

}