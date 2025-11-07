import { connectToDataBase } from "../database";
import { CheckinModel } from "../models/CheckinModel";
import { Request, Response } from "express";

export class CheckinController {
    static async getAllCheckins(req: Request, res:Response) : Promise<void> {
        try{
           const pool = await connectToDataBase();
           const result = await pool.request().query(`
            SELECT 
                CK_ID,
                CK_U_ID,
                CK_Data_Entrada,
                CK_Data_Saida,
                CK_Hora_Entrada,
                CK_Hora_Saida
            FROM 
                CHECKIN
            `)

            res.status(200).json(result.recordset);
        }
        catch(error) {
            console.error("Erro ao buscar checkins:", error)
            res.status(500).json({message: "Erro interno ao buscar dados."})
        }
    }

    static async getCheckinById(req: Request, res: Response) : Promise<void> {
        try {
          const id = parseInt(req.params.id);
          
          const pool = await connectToDataBase();
          const result = await pool.request().input("ID", id).query(`
            SELECT 
                CK_ID,
                CK_U_ID,
                CK_Data_Entrada,
                CK_Data_Saida,
                CK_Hora_Entrada,
                CK_Hora_Saida
            FROM 
                CHECKIN
            WHERE 
                CK_ID = @ID
            `);

            if (!result.recordset[0]) {
                res.status(404).json({ message: "Checkin não encontrado" });
                return;
            }
            res.status(400).json(result.recordset[0]);
        } 
        catch (error) {
            console.error("Erro ao buscar checkin:", error)
            res.status(500).json({message: "Erro interno ao buscar dados."})
        }
    }

    static async createCheckin(req: Request, res: Response) : Promise<void> {
        try {
            const {ud_id, data_entrada, data_saida, hora_entrada, hora_saida} = req.body
            const pool = await connectToDataBase();
            const result = await pool.request()
                                        .input("U_ID",ud_id)
                                        .input("DATA_ENTRADA", data_entrada)
                                        .input("DATA_SAIDA", data_saida)
                                        .input("HORA_ENTRADA", hora_entrada)
                                        .input("HORA_SAIDA", hora_saida)
                                        .query(`
                                            	INSERT INTO CHECKIN 
                                                OUTPUT INSERTED.CK_ID
                                                VALUES(@U_ID, @DATA_ENTRADA, @DATA_SAIDA, @HORA_ENTRADA, @HORA_SAIDA)
                                            `);
            res.status(200)
        }
        catch(error) {
            console.error("Erro ao criar checkin:",error);
            res.status(500).json({error: "Erro interno ao criar checkin"});
        }
    }
}