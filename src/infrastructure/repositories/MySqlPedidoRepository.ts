import { PedidoRepository } from '../../domain/repositories/PedidoRepository';
import { Pedido } from '../../domain/entities/Pedido';
import { pool } from '../database/mysql-connection';

export class MySqlPedidoRepository implements PedidoRepository {

  async crear(pedido: Pedido): Promise<number> { // ← void → number
    const [result]: any = await pool.execute(
      `INSERT INTO pedidos
     (id_usuario, fecha, desayunos, comidas, estado)
     VALUES (?, ?, ?, ?, ?)`,
      [
        pedido.idUsuario,
        pedido.fecha,
        pedido.desayunos,
        pedido.comidas,
        pedido.estado ?? 'ACTIVO'
      ]
    );
    return result.insertId; // ← devuelve el id generado
  }
  async actualizar(pedido: Pedido): Promise<void> {
    await pool.execute(
      `UPDATE pedidos
       SET desayunos = ?, comidas = ?, estado = ?
       WHERE id_pedido = ?`,
      [
        pedido.desayunos,
        pedido.comidas,
        pedido.estado,
        pedido.id
      ]
    );
  }

  async obtenerPorAreaYFecha(idUsuario: number, fecha: Date): Promise<Pedido | null> {
    const [rows]: any = await pool.execute(
      `SELECT * FROM pedidos WHERE id_usuario = ? AND fecha = ?`,
      [idUsuario, fecha]
    );

    if (rows.length === 0) return null;

    const row = rows[0];

    return new Pedido(
      row.id_pedido,
      row.id_usuario,
      row.area,
      new Date(row.fecha),
      row.desayunos,
      row.comidas,
      row.estado
    );
  }

  async obtenerPorFecha(fecha: Date): Promise<any[]> {

    const fechaString = fecha.toISOString().split("T")[0];

    const [rows]: any = await pool.execute(
      `
      SELECT 
        p.id_pedido,
        p.id_usuario,
        p.fecha,
        p.desayunos,
        p.comidas,
        p.estado,
        u.area
      FROM pedidos p
      JOIN usuarios u 
        ON u.id_usuario = p.id_usuario
      WHERE DATE(p.fecha) = ?
      ORDER BY u.area
      `,
      [fechaString]
    );

    return rows.map((row: any) => ({
      id: row.id_pedido,
      idUsuario: row.id_usuario,
      area: row.area,
      fecha: row.fecha,
      desayunos: row.desayunos,
      comidas: row.comidas,
      estado: row.estado
    }));

  }

async obtenerPedidoPorUsuarioYFecha(idUsuario: number, fecha: string): Promise<any | null> {
  const [rows]: any = await pool.execute(
    `SELECT id_pedido AS id, desayunos, comidas, estado
     FROM pedidos
     WHERE id_usuario = ?
       AND DATE(fecha) = ?
       AND estado IN ('ACTIVO', 'PENDIENTE_CAMBIO')
     LIMIT 1`,
    [idUsuario, fecha]
  );
  if (!rows.length) return null;
  return rows[0];
}

async obtenerPedidoPorId(id: number): Promise<any | null> {
  const [rows]: any = await pool.execute(
    `SELECT id_pedido AS id, estado, desayunos, comidas
     FROM pedidos WHERE id_pedido = ?`,
    [id]
  );
  if (!rows.length) return null;
  return rows[0];
}
}