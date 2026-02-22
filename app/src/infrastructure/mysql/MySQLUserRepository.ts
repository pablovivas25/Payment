
import { User } from "../../domain/entities/User.js";
import { UserRepository } from "../../domain/repositories/UserRepository.js";



export class MySQLUserRepository implements UserRepository{
 
    constructor(private connection:any){}
    async create(user:User):Promise<User>{
        const [result]:any =await this.connection.execute(
            "INSERT INTO user(email,balance,createdAt) VALUES (?,?,NOW())",
            [user.email,user.balance]
        );
        return new User(result.insertId,user.email,user.balance);
    }

    async findById(ind:number):Promise<User | null>{
        const [rows]:any=await this.connection.execute(
            "SELECT * FROM user WHERE id=?",
            [ind]
        );
        if(rows.length===0){
            return null;
        }
        const [row]=rows;
        return new User(row.id,row.email,Number(row.balance));
    }

    async updateBalance(userId:number,amount:number):Promise<void>{
        await this.connection.execute(
            "UPDATE user SET balance=? WHERE id=?",
            [amount,userId]
        );
    }
    
}