import { error } from "console";
import { Request, Response } from "express";
import { connectToDataBase } from "../database";

export class UserController {
  static async getAllProfessores(req: Request, res: Response): Promise<void> {
    try {
      const pool = await connectToDataBase();
      const result = await pool.request().query(`
        SELECT 
            U_ID as id,
            U_Nome as nome,
            U_Matricula as matricula,                  
            U_Email as email,
            U_Sexo as sexo
        FROM 
            USUARIO
        WHERE 
            U_TPU_ID = 2
        `);                                                               //MUDAR AS MODELSSSSSSSSSSSSSSSSSSSSSS
      res.status(200).json(result.recordset);
    } catch (error) {
      console.error("Erro ao buscar professores:", error);
      res.status(500).json({ message: "Erro interno ao buscar dados." });
    }
  }

  static async getUserById(req: Request, res: Response): Promise<void>{
    try {
      const id = parseInt(req.params.id);
      const pool = await connectToDataBase();
      const result = await pool.request().input("ID", id).query(`
            SELECT 
                U_ID as id, 
                U_Nome as nome, 
                U_Matricula as matricula, 
                U_Email as email, 
                U_Sexo as sexo
            FROM 
                USUARIO
            WHERE 
                U_ID = @ID AND U_TPU_ID = 2
            `);
      if (!result.recordset[0]) {
        res.status(404).json({ message: "Professor não encontrado" });
        return;
      }
      res.status(200).json(result.recordset[0]);
    } catch (error) {
      console.error("Erro ao buscar professor:", error);
      res.status(500).json({ message: "Erro interno ao buscar dados." });
    }
  }
}
