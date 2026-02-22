import { Transaction } from "../../domain/entities/Transaction.js";
import { TransactionRepository } from "../../domain/repositories/TransactionRepository.js";

export class MySQLTransactionRepository implements TransactionRepository{
    
    constructor(private connection:any){}
    async create(transaction:Transaction):Promise<Transaction>{
        const [result]:any=await this.connection.execute(
            "INSERT INTO transactions(from_user_id,to_user_id,amount,status_id,created_at) VALUES (?,?,?,?,NOW())",
            [transaction.fromUserId,transaction.toUserId,transaction.amount,transaction.statusId]
        );
        return new Transaction(result.insertId,transaction.fromUserId,transaction.toUserId,transaction.amount,transaction.statusId,transaction.createdAt);
    }
    async findById(id:number):Promise<Transaction | null>{
        const [rows]:any=await this.connection.execute(
            "SELECT * FROM transactions WHERE id=?",
            [id]
        );
        if(rows.length===0){
            return null;
        }
        const [row]=rows;
        return new Transaction(row.id,row.from_user_id,row.to_user_id,row.amount,row.status_id,row.created_at);
    }
    async update(transactionId:number,statusId:number):Promise<void>{
        await this.connection.execute(
            "UPDATE transactions SET status_id=? WHERE id=?",
            [statusId,transactionId]
        );
    }
}