import { UsuarioRepository } from "../../domain/repositories/UsuarioRepository";
import { Usuario } from "../../domain/entities/Usuario";
import { pool } from "../database/mysql-connection";

export class MySqlUsuarioRepository implements UsuarioRepository {

  async obtenerTodos(): Promise<Usuario[]> {

    const [rows]: any = await pool.query(`
      SELECT 
        id_usuario AS idUsuario,
        area,
        es_admin AS esAdmin
      FROM usuarios
      WHERE es_admin = false
      ORDER BY area
    `);

    return rows.map((row:any)=> new Usuario(
      row.idUsuario,
      row.area,
      row.esAdmin
    ));

  }

  async obtenerPorId(idUsuario: number): Promise<Usuario | null> {

    const [rows]: any = await pool.query(`
      SELECT 
        id_usuario AS idUsuario,
        area,
        es_admin AS esAdmin
      FROM usuarios
      WHERE id_usuario = ?
    `,[idUsuario]);

    if(rows.length === 0){
      return null
    }

    const row = rows[0]

    return new Usuario(
      row.idUsuario,
      row.area,
      row.esAdmin
    )

  }

}