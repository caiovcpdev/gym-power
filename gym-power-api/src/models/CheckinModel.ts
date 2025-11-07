import { connectToDataBase } from "../database";

export interface Checkin{
    id: number,
    id_aluno: number,
    entrada: Date,
    saida: Date,
    id_professor: number
}


export class CheckinModel {

    static async findAll() : Promise<Checkin []> {
        try{
            const pool = await connectToDataBase();
            const result = await pool.request().execute("STB_GET_ALL_CHECKINS")

            if(!result.recordset || result.recordset.length === 0){
                console.warn("Nenhum registro encontrado no banco.")
                return []; 
            }

            const checkins : Checkin [] = result.recordset.map((row:any)=>({
                id: row.CK_ID,
                id_aluno: row.CK_A_ID,
                entrada: row.CK_Entrada,
                saida: row.CK_Saida,
                id_professor: row.CK_P_ID
            }));

            return checkins;
        }
        catch(error){
            console.error("Erro ao executar a procedure STB_GET_ALL_CHECKINS:", error);
            throw new Error("Erro ao buscar alunos no banco de dados");
        }
    }

    static async findById (id: number): Promise<Checkin | undefined>  {
       try{
            const pool = await connectToDataBase();
            const result = await pool
                                .request()
                                .input("ID", id)
                                .execute("STB_GET_CHECKIN_BY_ID")
            if (!result.recordset || result.recordset.length === 0){
                console.warn("Nenhum registro encontrado no banco.")
                return; 
            }
            
            const row = result.recordset[0];

            const checkin : Checkin = {
                id: row.CK_ID,
                id_aluno: row.CK_A_ID,
                entrada: row.CK_Entrada,
                saida: row.CK_Saida,
                id_professor: row.CK_P_ID
            }

            return checkin;
       }
       catch(error){
        console.error("Erro ao executar a procedure STB_GET_CHECKIN_BY_ID:", error);
        throw new Error("Erro ao buscar alunos no banco de dados");
       }
    }

    static async create(checkin: Omit<Checkin, "id">): Promise<Checkin>{
        try {
            const pool = await connectToDataBase();
            const result = await pool  
                                .request()
                                .input("ALUNO_ID", checkin.id_aluno)
                                .input("ENTRADA", checkin.entrada)
                                .input("SAIDA", checkin.saida)
                                .input("PROFESSOR_ID", checkin.id_professor)
                                .execute("STB_CREATE_CHECKIN"); 
            if (!result.recordset || result.recordset.length === 0){
                console.warn("Falha ao criar aluno: nenhum ID retornado.")    
            }
            const newId = result.recordset[0].NEW_ID;

            return {
                id: newId,
                ...checkin,
            };
        }
        catch(error) {
            console.error("Erro ao executar a procedure STB_CREATE_ALUNO:", error);
            throw new Error("Erro ao criar aluno no banco de dados");   
        }
    }
}