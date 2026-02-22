import {Request,Response} from "express";
import { pool } from "../../../infrastructure/mysql/connection.js";
import { TransferMoneyUseCase } from "../../../application/use-cases/TransferMoneyUseCase.js";
import { MySQLUnitOfWork } from "../../../infrastructure/mysql/MySQLUnitOfWork.js";

export class TransactionController{
    async create(req:Request,res:Response){
        try{
            const {fromUserId,toUserId,amount}=req.body;
            const connection=await pool.getConnection();
            const unw=new MySQLUnitOfWork(connection);
            const transactionCase=new TransferMoneyUseCase(unw);
            const transaction=await transactionCase.execute(Number(fromUserId),Number(toUserId),Number(amount));
            return res.status(201).json(transaction);
        }catch(error:any){
            return res.status(400).json({error:error.message});
        }
    }
}