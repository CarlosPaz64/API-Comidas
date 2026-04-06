// src/interfaces/controllers/SolicitudController.ts
import { Request, Response } from 'express';
import { CrearSolicitudCambioUseCase } from '../../application/use-cases/CrearSolicitudCambioUseCase';
import { ObtenerSolicitudesPendientesUseCase } from '../../application/use-cases/ObtenerSolicitudesPendientesUseCase';
import { AprobarSolicitudUseCase } from '../../application/use-cases/AprobarSolicitudUseCase';
import { RechazarSolicitudUseCase } from '../../application/use-cases/RechazarSolicitudUseCase';

export class SolicitudController {
  constructor(
    private crearUC: CrearSolicitudCambioUseCase,
    private obtenerUC: ObtenerSolicitudesPendientesUseCase,
    private aprobarUC: AprobarSolicitudUseCase,
    private rechazarUC: RechazarSolicitudUseCase
  ) {}

  // SOLO cambia este método, el resto del controller queda igual
crear = async (req: Request, res: Response) => {
  console.log('Body recibido:', req.body);
  console.log('Tipos:', {
    idPedido: typeof req.body.idPedido,
    nuevosDesayunos: typeof req.body.nuevosDesayunos,
    nuevasComidas: typeof req.body.nuevasComidas,
  });
  try {
    const insertId = await this.crearUC.execute(req.body);
    res.status(201).json({ message: 'Solicitud enviada', id: insertId });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
};

  obtenerPendientes = async (_: Request, res: Response) => {
    try {
      const solicitudes = await this.obtenerUC.execute();
      res.json(solicitudes);
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  };

  aprobar = async (req: Request, res: Response) => {
    try {
      await this.aprobarUC.execute(Number(req.params.id));
      res.json({ message: 'Solicitud aprobada' });
    } catch (e: any) {
      res.status(400).json({ error: e.message });
    }
  };

  rechazar = async (req: Request, res: Response) => {
    try {
      await this.rechazarUC.execute(Number(req.params.id));
      res.json({ message: 'Solicitud rechazada' });
    } catch (e: any) {
      res.status(400).json({ error: e.message });
    }
  };
}