import { Request, Response } from "express";
import { ObtenerUsuariosUseCase } from "../../application/use-cases/ObtenerUsuariosUseCase";
import { ObtenerUsuarioPorIdUseCase } from "../../application/use-cases/ObtenerUsuarioPorIdUseCase";

export class UsuarioController {

  constructor(
    private obtenerUsuariosUC: ObtenerUsuariosUseCase,
    private obtenerUsuarioPorIdUC: ObtenerUsuarioPorIdUseCase
  ){}

  obtenerUsuarios = async(req:Request,res:Response)=>{

    try{

      const usuarios = await this.obtenerUsuariosUC.execute()

      res.json(usuarios)

    }catch(error){

      res.status(500).json({
        error:"Error obteniendo usuarios"
      })

    }

  }

  obtenerUsuarioPorId = async(req:Request,res:Response)=>{

    try{

      const id = Number(req.params.id)

      const usuario =
        await this.obtenerUsuarioPorIdUC.execute(id)

      if(!usuario){

        return res.status(404).json({
          error:"Usuario no encontrado"
        })

      }

      res.json(usuario)

    }catch(error){

      res.status(500).json({
        error:"Error obteniendo usuario"
      })

    }

  }

}