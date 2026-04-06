  // src/interfaces/controllers/PedidoController.ts
  import { Request, Response } from 'express';
  import ExcelJS from 'exceljs';
  import PDFDocument from 'pdfkit';
  import { CrearPedidoUseCase } from '../../application/use-cases/CrearPedidoUseCase';
  import { ObtenerPedidosPorFechaUseCase } from '../../application/use-cases/ObtenerPedidosPorFechaUseCase';
  import { ObtenerPedidosHoyUseCase } from '../../application/use-cases/ObtenerPedidosHoyUseCase';
  import { pool } from '../../infrastructure/database/mysql-connection';
  import { ObtenerPedidoHoyPorUsuarioUseCase } from '../../application/use-cases/ObtenerPedidoHoyPorUsuarioUseCase';

  export class PedidoController {

    constructor(
      private crearPedidoUseCase: CrearPedidoUseCase,
      private obtenerPedidosUC: ObtenerPedidosPorFechaUseCase,
      private obtenerPedidosHoyUC: ObtenerPedidosHoyUseCase,
      private obtenerPedidosHoyPorUsuarioUC: ObtenerPedidoHoyPorUsuarioUseCase
    ) {}

    crear = async (req: Request, res: Response) => {
      try {
        await this.crearPedidoUseCase.execute(req.body);
        res.status(201).json({ message: 'Pedido creado correctamente' });
      } catch (error: any) {
        res.status(400).json({ error: error.message });
      }
    };

    obtenerPorFecha = async (req: Request, res: Response) => {
      try {
        const fecha = new Date(req.query.fecha as string);
        const pedidos = await this.obtenerPedidosUC.execute(fecha);
        res.json(pedidos);
      } catch (error: any) {
        res.status(400).json({ error: error.message });
      }
    };

    obtenerHoy = async (req: Request, res: Response) => {
      try {
        const pedidos = await this.obtenerPedidosHoyUC.execute();
        res.json(pedidos);
      } catch (error) {
        res.status(500).json({ error: 'Error al obtener pedidos del día' });
      }
    };

    // ─── Helper privado con JOIN ───────────────────────────────────────────────
    private async obtenerPedidosConArea(fecha: string) {
      const [rows]: any = await pool.execute(
        `SELECT
          p.id_pedido  AS id,
          u.area,
          p.desayunos,
          p.comidas,
          p.estado,
          DATE_FORMAT(p.fecha, '%Y-%m-%d') AS fecha
        FROM pedidos p
        JOIN usuarios u ON u.id_usuario = p.id_usuario
        WHERE DATE(p.fecha) = ?
        ORDER BY u.area`,
        [fecha]
      );
      return rows as Array<{
        id: number; area: string;
        desayunos: number; comidas: number;
        estado: string; fecha: string;
      }>;
    }

    // ─── Excel con área ────────────────────────────────────────────────────────

  exportarExcelHoy = async (_req: Request, res: Response) => {
    const fecha = (_req.query.fecha as string) ?? new Date().toISOString().split('T')[0];
    const pedidos = await this.obtenerPedidosConArea(fecha);

    const workbook = new ExcelJS.Workbook();
    workbook.creator = "FoodAdmin CEDIS";
    const sheet = workbook.addWorksheet("Pedidos");

    // ── Título ──
    sheet.mergeCells("A1:E1");
    const titleCell = sheet.getCell("A1");
    titleCell.value = `Pedidos del día — ${new Date(fecha).toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" })}`;
    titleCell.font      = { name: "Calibri", bold: true, size: 14, color: { argb: "FFFFFFFF" } };
    titleCell.fill      = { type: "pattern", pattern: "solid", fgColor: { argb: "FFEA580C" } };
    titleCell.alignment = { horizontal: "center", vertical: "middle" };
    sheet.getRow(1).height = 32;

    // ── Cabecera ──
    const headers = ["Área", "Desayunos", "Comidas", "Estado", "Fecha"];
    const headerRow = sheet.getRow(2);
    headers.forEach((h, i) => {
      const cell = headerRow.getCell(i + 1);
      cell.value     = h;
      cell.font      = { name: "Calibri", bold: true, size: 11, color: { argb: "FF0F172A" } };
      cell.fill      = { type: "pattern", pattern: "solid", fgColor: { argb: "FFF1F5F9" } };
      cell.alignment = { horizontal: "center", vertical: "middle" };
      cell.border    = { bottom: { style: "thin", color: { argb: "FFE2E8F0" } } };
    });
    headerRow.height = 24;

    // Anchos
    sheet.columns = [
      { key: "area",      width: 24 },
      { key: "desayunos", width: 14 },
      { key: "comidas",   width: 14 },
      { key: "estado",    width: 18 },
      { key: "fecha",     width: 16 },
    ];

    // ── Filas ──
    pedidos.forEach((p, idx) => {
      const row = sheet.getRow(idx + 3);
      row.getCell(1).value = p.area;
      row.getCell(2).value = p.desayunos;
      row.getCell(3).value = p.comidas;
      row.getCell(4).value = p.estado;
      row.getCell(5).value = p.fecha;

      // Alternar fondo
      const bg = idx % 2 === 0 ? "FFFFFFFF" : "FFFAFAFA";
      [1,2,3,4,5].forEach(col => {
        const cell = row.getCell(col);
        cell.fill      = { type: "pattern", pattern: "solid", fgColor: { argb: bg } };
        cell.font      = { name: "Calibri", size: 11 };
        cell.alignment = { horizontal: col === 1 ? "left" : "center", vertical: "middle" };
      });
      row.height = 22;
    });

    // ── Fila de totales ──
    const totalRow = sheet.getRow(pedidos.length + 3);
    totalRow.getCell(1).value = "TOTAL";
    totalRow.getCell(2).value = pedidos.reduce((a, p) => a + p.desayunos, 0);
    totalRow.getCell(3).value = pedidos.reduce((a, p) => a + p.comidas,   0);
    [1,2,3].forEach(col => {
      const cell = totalRow.getCell(col);
      cell.font      = { name: "Calibri", bold: true, size: 11, color: { argb: "FFEA580C" } };
      cell.fill      = { type: "pattern", pattern: "solid", fgColor: { argb: "FFFFF7ED" } };
      cell.alignment = { horizontal: col === 1 ? "left" : "center", vertical: "middle" };
      cell.border    = { top: { style: "thin", color: { argb: "FFFED7AA" } } };
    });
    totalRow.height = 24;

    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    res.setHeader("Content-Disposition", "attachment; filename=pedidos_hoy.xlsx");
    await workbook.xlsx.write(res);
    res.end();
  };

  exportarPdfHoy = async (_req: Request, res: Response) => {
    const fecha = (_req.query.fecha as string) ?? new Date().toISOString().split('T')[0];
    const pedidos = await this.obtenerPedidosConArea(fecha);

    const doc = new PDFDocument({ margin: 48, size: "A4" });
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "attachment; filename=pedidos_hoy.pdf");
    doc.pipe(res);

    const hoy = new Date().toLocaleDateString("es-MX", {
      day: "numeric", month: "long", year: "numeric",
    });

    const W      = 595 - 96; // ancho útil (A4 - márgenes)
    const L      = 48;       // margen izquierdo
    const cols   = { area: L, desayunos: L+220, comidas: L+300, estado: L+375, fecha: L+455 };
    const ROW_H  = 22;

    // ── Encabezado del doc ──
    doc.rect(0, 0, 595, 70).fill("#EA580C");
    doc.fillColor("#FFFFFF")
      .fontSize(18).font("Helvetica-Bold")
      .text("Pedidos del día", L, 18, { width: W });
    doc.fontSize(10).font("Helvetica")
      .text(hoy, L, 42, { width: W });

    doc.fillColor("#0F172A").moveDown(2);

    // ── Cabecera de tabla ──
    const headerY = doc.y;
    doc.rect(L, headerY - 4, W, ROW_H).fill("#F1F5F9");
    doc.fillColor("#94A3B8").fontSize(8).font("Helvetica-Bold");
    const heads = [
      ["ÁREA", cols.area], ["DESAYUNOS", cols.desayunos],
      ["COMIDAS", cols.comidas], ["ESTADO", cols.estado], ["FECHA", cols.fecha],
    ] as [string, number][];
    heads.forEach(([label, x]) => doc.text(label, x, headerY, { width: 70 }));

    doc.moveTo(L, headerY + ROW_H - 6).lineTo(L + W, headerY + ROW_H - 6)
      .strokeColor("#E2E8F0").lineWidth(0.5).stroke();

    // ── Filas ──
    let y = headerY + ROW_H;
    pedidos.forEach((p, i) => {
      if (i % 2 === 0) {
        doc.rect(L, y - 4, W, ROW_H).fill("#FAFAFA");
      }
      doc.fillColor("#0F172A").fontSize(10).font("Helvetica");
      doc.text(p.area,              cols.area,      y, { width: 200 });
      doc.text(String(p.desayunos), cols.desayunos, y, { width: 70  });
      doc.text(String(p.comidas),   cols.comidas,   y, { width: 70  });
      doc.text(p.estado,            cols.estado,    y, { width: 70  });
      doc.text(p.fecha,             cols.fecha,     y, { width: 80  });
      y += ROW_H;
    });

    // ── Fila de totales ──
    doc.rect(L, y - 4, W, ROW_H).fill("#FFF7ED");
    doc.fillColor("#EA580C").fontSize(10).font("Helvetica-Bold");
    doc.text("TOTAL", cols.area, y, { width: 200 });
    doc.text(String(pedidos.reduce((a, p) => a + p.desayunos, 0)), cols.desayunos, y, { width: 70 });
    doc.text(String(pedidos.reduce((a, p) => a + p.comidas,   0)), cols.comidas,   y, { width: 70 });

    doc.end();
  };
obtenerMiPedidoHoy = async (req: Request, res: Response) => {
  try {
    const idUsuario = Number(req.query.idUsuario);
    const fecha     = req.query.fecha as string;

    if (!idUsuario || !fecha) {
      return res.status(400).json({ error: 'idUsuario y fecha son requeridos' });
    }

    const pedido = await this.obtenerPedidosHoyPorUsuarioUC.execute(idUsuario, fecha);
    res.json(pedido ?? null);
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
};
}