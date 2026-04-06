// src/interfaces/controllers/MenuController.ts
import { Request, Response } from 'express';

export class MenuController {
  constructor(
    private crearUC: any,
    private actualizarUC: any,
    private eliminarUC: any,
    private obtenerActualUC: any
  ) {}

  crear = async (req: Request, res: Response) => {
    try {
      await this.crearUC.execute(req.body);
      res.status(201).json({ message: 'Menú creado correctamente' });
    } catch (e: any) {
      res.status(400).json({ error: e.message });
    }
  };

  actualizar = async (req: Request, res: Response) => {
    try {
      await this.actualizarUC.execute(Number(req.params.id), req.body);
      res.json({ message: 'Menú actualizado correctamente' });
    } catch (e: any) {
      res.status(400).json({ error: e.message });
    }
  };

  eliminar = async (req: Request, res: Response) => {
    try {
      await this.eliminarUC.execute(Number(req.params.id));
      res.json({ message: 'Menú eliminado correctamente' });
    } catch (e: any) {
      res.status(400).json({ error: e.message });
    }
  };

  obtenerActual = async (_: Request, res: Response) => {
    try {
      const menu = await this.obtenerActualUC.execute();
      if (!menu) return res.status(404).json({ message: 'Sin menú' }); // ← 404 explícito
      res.json(menu);
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  };
}