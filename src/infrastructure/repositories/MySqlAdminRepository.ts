import { pool } from "../database/mysql-connection";
import { AdminRepository } from "../../domain/repositories/AdminRepository";
import { AdminPin } from "../../domain/entities/AdminPin";

export class MySqlAdminRepository implements AdminRepository {

  async obtenerPinHoy(): Promise<AdminPin | null> {

    const [rows]: any = await pool.query(`
      SELECT fecha, pin_hash
      FROM admin_pin
      WHERE fecha = CURDATE()
    `);

    if(rows.length === 0){
      return null;
    }

    return new AdminPin(
      rows[0].fecha,
      rows[0].pin_hash
    );

  }

    // Toma el registro más reciente sin importar la fecha
  async obtenerUltimoPin(): Promise<AdminPin | null> {
    const [rows]: any = await pool.query(`
      SELECT fecha, pin_hash
      FROM admin_pin
      ORDER BY fecha DESC
      LIMIT 1
    `);
    if (rows.length === 0) return null;
    return new AdminPin(rows[0].fecha, rows[0].pin_hash);
  }

  async guardarPin(pinHash: string): Promise<void> {

    await pool.query(`
      INSERT INTO admin_pin (fecha, pin_hash)
      VALUES (CURDATE(), ?)
      ON DUPLICATE KEY UPDATE
      pin_hash = VALUES(pin_hash)
    `,[pinHash]);

  }

}