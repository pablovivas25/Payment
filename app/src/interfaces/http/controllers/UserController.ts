import { Request, Response } from "express";
import { CreateUserUseCase} from "../../../application/use-cases/CreateUserUseCase.js";
import { MySQLUserRepository } from "../../../infrastructure/mysql/MySQLUserRepository.js";
import { pool } from "../../../infrastructure/mysql/connection.js";


export class UserController{
    
    async create(req:Request, res:Response){

        try{
            const {email,balance}=req.body;
            const resp=new MySQLUserRepository(pool);
            const userCase=new CreateUserUseCase(resp);
            const user=await userCase.execute(email,balance);
            return res.status(201).json(user);
        }catch(error:any){
            return res.status(400).json({error:error.message});
        }
    }

    async updateBalance(req:Request,res:Response){
        try{
            const {userId,amount}=req.body;
            const resp=new MySQLUserRepository(pool);
            const userCase=new CreateUserUseCase(resp);
            await userCase.updateBalance(Number(userId),Number(amount));
            return res.status(200).json({message:"Balance updated successfully"});
        }catch(error:any){
            return res.status(400).json({error:error.message});
        }
    }

    async findById(req:Request,res:Response){
        try{
            const id=req.params.id;
            const resp=new MySQLUserRepository(pool);
            const userCase=new CreateUserUseCase(resp);
            const user=await userCase.findById(Number(id));
            return res.status(200).json(user);
        }catch(error:any){
            return res.status(400).json({error:error.message});
        }
    }
}
