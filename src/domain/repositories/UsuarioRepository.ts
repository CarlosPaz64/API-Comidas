import { Usuario } from "../entities/Usuario";

export interface UsuarioRepository {

  obtenerTodos(): Promise<Usuario[]>

  obtenerPorId(idUsuario:number): Promise<Usuario | null>

}