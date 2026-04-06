import { UsuarioRepository } from "../../domain/repositories/UsuarioRepository";

export class ObtenerUsuariosUseCase {

  constructor(
    private usuarioRepo: UsuarioRepository
  ) {}

  async execute(){

    return this.usuarioRepo.obtenerTodos()

  }

}