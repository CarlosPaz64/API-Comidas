// src/infrastructure/repositories/MySqlMenuRepository.ts
import { MenuRepository } from '../../domain/repositories/MenuRepository';
import { MenuSemanal } from '../../domain/entities/MenuSemanal';
import { pool } from '../database/mysql-connection';
import { ResultSetHeader } from 'mysql2/promise';

// Helper: convierte fila DB (snake_case) → objeto frontend (camelCase)
function mapRow(r: any): any {
  return {
    id:                r.id_menu,
    fechaInicio:       r.fecha_inicio instanceof Date
                         ? r.fecha_inicio.toISOString().split('T')[0]
                         : String(r.fecha_inicio).split('T')[0],
    lunesDesayuno:     r.lunes_desayuno    ?? '',
    lunesComida:       r.lunes_comida      ?? '',
    martesDesayuno:    r.martes_desayuno   ?? '',
    martesComida:      r.martes_comida     ?? '',
    miercolesDesayuno: r.miercoles_desayuno ?? '',
    miercolesComida:   r.miercoles_comida  ?? '',
    juevesDesayuno:    r.jueves_desayuno   ?? '',
    juevesComida:      r.jueves_comida     ?? '',
    viernesDesayuno:   r.viernes_desayuno  ?? '',
    viernesComida:     r.viernes_comida    ?? '',
    sabadoComida:      r.sabado_comida     ?? '',
    domingoComida:     r.domingo_comida    ?? '',
  };
}

export class MySqlMenuRepository implements MenuRepository {

  async crear(menu: MenuSemanal): Promise<void> {
    await pool.query<ResultSetHeader>(
      `INSERT INTO menu_semanal (
         fecha_inicio,
         lunes_desayuno,    lunes_comida,
         martes_desayuno,   martes_comida,
         miercoles_desayuno, miercoles_comida,
         jueves_desayuno,   jueves_comida,
         viernes_desayuno,  viernes_comida,
         sabado_comida,     domingo_comida
       ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        menu.fechaInicio,
        menu.lunesDesayuno,    menu.lunesComida,
        menu.martesDesayuno,   menu.martesComida,
        menu.miercolesDesayuno, menu.miercolesComida,
        menu.juevesDesayuno,   menu.juevesComida,
        menu.viernesDesayuno,  menu.viernesComida,
        menu.sabadoComida,     menu.domingoComida,
      ]
    );
  }

  async actualizar(menu: MenuSemanal): Promise<void> {
    await pool.query<ResultSetHeader>(
      `UPDATE menu_semanal
       SET fecha_inicio       = ?,
           lunes_desayuno     = ?, lunes_comida       = ?,
           martes_desayuno    = ?, martes_comida      = ?,
           miercoles_desayuno = ?, miercoles_comida   = ?,
           jueves_desayuno    = ?, jueves_comida      = ?,
           viernes_desayuno   = ?, viernes_comida     = ?,
           sabado_comida      = ?, domingo_comida     = ?
       WHERE id_menu = ?`,
      [
        menu.fechaInicio,
        menu.lunesDesayuno,    menu.lunesComida,
        menu.martesDesayuno,   menu.martesComida,
        menu.miercolesDesayuno, menu.miercolesComida,
        menu.juevesDesayuno,   menu.juevesComida,
        menu.viernesDesayuno,  menu.viernesComida,
        menu.sabadoComida,     menu.domingoComida,
        menu.id,
      ]
    );
  }

  async eliminar(id: number): Promise<void> {
    await pool.execute(
      `DELETE FROM menu_semanal WHERE id_menu = ?`,
      [id]
    );
  }

  async obtenerPorId(id: number): Promise<any | null> {
    const [rows]: any = await pool.execute(
      `SELECT * FROM menu_semanal WHERE id_menu = ?`,
      [id]
    );
    if (!rows || rows.length === 0) return null;
    return mapRow(rows[0]);
  }

  async obtenerActual(): Promise<any | null> {
    const [rows]: any = await pool.execute(
      `SELECT * FROM menu_semanal
       ORDER BY fecha_inicio DESC
       LIMIT 1`
    );
    if (!rows || rows.length === 0) return null;
    return mapRow(rows[0]); // ← devuelve camelCase directo
  }
}