import bcrypt from "bcrypt";
import { AdminRepository } from "../../domain/repositories/AdminRepository";

export class ActualizarPinUseCase {

  constructor(
    private adminRepo: AdminRepository
  ) {}

  async execute(pin:string){

    if(pin.length < 4){
      throw new Error("El PIN debe tener al menos 4 dígitos");
    }

    const hash =
      await bcrypt.hash(pin,10);

    await this.adminRepo.guardarPin(hash);

  }

}