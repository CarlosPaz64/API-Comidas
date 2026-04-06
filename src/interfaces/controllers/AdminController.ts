import { Request, Response } from 'express';
import { BloquearAppUseCase } from '../../application/use-cases/BloquearAppUseCase';
import { DesbloquearAppUseCase } from '../../application/use-cases/DesbloquearAppUseCase';
import { ObtenerEstadoAppUseCase } from '../../application/use-cases/ObtenerEstadoAppUseCase';
import { ValidarPinAdminUseCase } from '../../application/use-cases/ValidarPinAdminUseCase';
import { ActualizarPinUseCase } from '../../application/use-cases/ActualizarPinUseCase';
import { GenerarPinPruebaUseCase } from '../../application/use-cases/GenerarPinPruebaUseCase';


export class AdminController {

  constructor(
    private bloquearUC: BloquearAppUseCase,
    private desbloquearUC: DesbloquearAppUseCase,
    private estadoUC: ObtenerEstadoAppUseCase,
    private validarPinUC: ValidarPinAdminUseCase,
    private actualizarPinUC: ActualizarPinUseCase,
    private generarPinUC: GenerarPinPruebaUseCase
  ) {}

  bloquear = async (_: Request, res: Response) => {
    await this.bloquearUC.execute();
    res.json({ message: 'Aplicación bloqueada' });
  };

  desbloquear = async (_: Request, res: Response) => {
    await this.desbloquearUC.execute();
    res.json({ message: 'Aplicación desbloqueada' });
  };

  estado = async (_: Request, res: Response) => {
    const bloqueada = await this.estadoUC.execute();
    res.json({ bloqueado: bloqueada });
  };

  login = async (req:Request,res:Response)=>{

    try{

      const { pin } = req.body;

      await this.validarPinUC.execute(pin);

      res.json({ autorizado:true });

    }catch(error:any){

      res.status(401).json({
        autorizado:false,
        error:error.message
      });

    }

  };

 // Reemplaza el método en AdminController.ts
actualizarPin = async (req: Request, res: Response) => {
  try {
    const { pinNuevo } = req.body; // ← toma solo el nuevo PIN
    await this.actualizarPinUC.execute(pinNuevo);
    res.json({ message: "PIN actualizado" });
  } catch (e: any) {
    res.status(400).json({ error: e.message });
  }
};

  generarPinPrueba = async(_:Request,res:Response)=>{

    const pin =
      await this.generarPinUC.execute();

    res.json({
      pin
    });

  };
}