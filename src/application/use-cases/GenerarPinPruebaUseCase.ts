import { AdminRepository } from "../../domain/repositories/AdminRepository";
import { PinService } from "../services/PinService";

export class GenerarPinPruebaUseCase {
  constructor(private adminRepo: AdminRepository) {}

  async execute() {
    const pin = "prueba123"; // PIN por defecto en lugar de aleatorio

    console.log(`Pin de prueba establecido: ${pin}`);

    const hash = await PinService.generarHash(pin);
    await this.adminRepo.guardarPin(hash);

    return pin;
  }
} 