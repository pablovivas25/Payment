import { User } from "../entities/User.js";

export interface UserRepository{
 
    create(user:User):Promise<User>;
    findById(id:number):Promise<User | null>;
    updateBalance(userId:number,amount:number):Promise<void>;
}