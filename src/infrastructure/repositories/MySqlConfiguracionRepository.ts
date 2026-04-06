import { ConfiguracionRepository } from '../../domain/repositories/ConfiguracionRepository';
import { pool } from '../database/mysql-connection';

export class MySqlConfiguracionRepository implements ConfiguracionRepository {

  async obtener(clave: string): Promise<string | null> {
    const [rows]: any = await pool.execute(
      `SELECT valor FROM configuracion WHERE clave = ?`,
      [clave]
    );

    if (rows.length === 0) return null;

    return rows[0].valor;
  }

  async actualizar(clave: string, valor: string): Promise<void> {
    await pool.execute(
      `UPDATE configuracion SET valor = ? WHERE clave = ?`,
      [valor, clave]
    );
  }
}