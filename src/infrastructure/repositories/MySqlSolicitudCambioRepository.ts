// src/infrastructure/repositories/MySqlSolicitudCambioRepository.ts
import { pool } from '../database/mysql-connection';
import { SolicitudCambioRepository } from '../../domain/repositories/SolicitudCambioRepository';
import { SolicitudCambio } from '../../domain/entities/SolicitudCambio';

export class MySqlSolicitudCambioRepository implements SolicitudCambioRepository {

  async crear(s: SolicitudCambio): Promise<void> {
    // Sin getConnection — queries directas al pool
    await pool.execute(
      `INSERT INTO solicitudes_cambio (id_pedido, nuevos_desayunos, nuevas_comidas)
       VALUES (?, ?, ?)`,
      [s.idPedido, s.nuevosDesayunos, s.nuevasComidas]
    );
    await pool.execute(
      `UPDATE pedidos SET estado = 'PENDIENTE_CAMBIO' WHERE id_pedido = ?`,
      [s.idPedido]
    );
  }

  async obtenerPendientes(): Promise<any[]> {
    const [rows]: any = await pool.execute(
      `SELECT
         sc.id_solicitud     AS id,
         sc.id_pedido        AS idPedido,
         sc.nuevos_desayunos AS nuevosDesayunos,
         sc.nuevas_comidas   AS nuevasComidas,
         sc.creado_en        AS creadoEn,
         p.desayunos         AS desayunosActuales,
         p.comidas           AS comidasActuales,
         p.fecha,
         u.area
       FROM solicitudes_cambio sc
       JOIN pedidos  p ON p.id_pedido  = sc.id_pedido
       JOIN usuarios u ON u.id_usuario = p.id_usuario
       WHERE sc.aprobado IS NULL
       ORDER BY sc.creado_en ASC`
    );
    return rows;
  }

  async obtenerPorId(id: number): Promise<SolicitudCambio | null> {
    const [rows]: any = await pool.execute(
      `SELECT * FROM solicitudes_cambio WHERE id_solicitud = ?`,
      [id]
    );
    if (!rows.length) return null;
    const r = rows[0];
    return new SolicitudCambio(
      r.id_solicitud, r.id_pedido,
      r.nuevos_desayunos, r.nuevas_comidas, r.aprobado
    );
  }

  async aprobar(id: number): Promise<void> {
    // Obtener la solicitud primero
    const [rows]: any = await pool.execute(
      `SELECT * FROM solicitudes_cambio WHERE id_solicitud = ?`,
      [id]
    );
    if (!rows.length) throw new Error('Solicitud no encontrada');
    const s = rows[0];

    // Actualizar pedido con nuevos valores
    await pool.execute(
      `UPDATE pedidos
       SET desayunos = ?, comidas = ?, estado = 'ACTIVO'
       WHERE id_pedido = ?`,
      [s.nuevos_desayunos, s.nuevas_comidas, s.id_pedido]
    );

    // Marcar solicitud como aprobada
    await pool.execute(
      `UPDATE solicitudes_cambio SET aprobado = TRUE WHERE id_solicitud = ?`,
      [id]
    );
  }

  async rechazar(id: number): Promise<void> {
    const [rows]: any = await pool.execute(
      `SELECT id_pedido FROM solicitudes_cambio WHERE id_solicitud = ?`,
      [id]
    );
    if (!rows.length) throw new Error('Solicitud no encontrada');

    // Regresa el pedido a ACTIVO
    await pool.execute(
      `UPDATE pedidos SET estado = 'ACTIVO' WHERE id_pedido = ?`,
      [rows[0].id_pedido]
    );

    // Marcar solicitud como rechazada
    await pool.execute(
      `UPDATE solicitudes_cambio SET aprobado = FALSE WHERE id_solicitud = ?`,
      [id]
    );
  }
}