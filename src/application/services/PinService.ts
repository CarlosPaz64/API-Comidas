// src/application/services/PinService.ts
import bcrypt from "bcrypt";

export class PinService {
  static generarPinAleatorio(): string {
    return Math.floor(1000 + Math.random() * 9000).toString();
  }

  static async generarHash(pin: string) {
    return bcrypt.hash(pin, 10);
  }
}