import bcrypt from "bcrypt";
import { AdminRepository } from "../../domain/repositories/AdminRepository";

export class ValidarPinAdminUseCase {

  constructor(
    private adminRepo: AdminRepository
  ) {}

  async execute(pin:string){

    const registro =
      await this.adminRepo.obtenerUltimoPin();

    if(!registro){
      throw new Error("No existe PIN configurado");
    }

    const valido =
      await bcrypt.compare(pin, registro.pinHash);

    if(!valido){
      throw new Error("PIN incorrecto");
    }

    return true;

  }

}