import { Transaction } from "../entities/Transaction.js";

export interface TransactionRepository{
    create(transaction:Transaction):Promise<Transaction>;
    findById(id:number):Promise<Transaction | null>;
    update(transactionId:number,statusId:number):Promise<void>;
}