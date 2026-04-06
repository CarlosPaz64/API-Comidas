import { UsuarioRepository } from "../../domain/repositories/UsuarioRepository";

export class ObtenerUsuarioPorIdUseCase {

  constructor(
    private usuarioRepo: UsuarioRepository
  ){}

  async execute(idUsuario:number){

    return this.usuarioRepo.obtenerPorId(idUsuario)

  }

}