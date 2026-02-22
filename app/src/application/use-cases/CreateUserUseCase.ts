import { User } from "../../domain/entities/User.js";
import { UserRepository } from "../../domain/repositories/UserRepository.js";

export class CreateUserUseCase{
    constructor(private userRepository:UserRepository){}

    async execute(email:string,balance:number):Promise<User>{

        if(balance<0){
            throw new Error("Balance cannot be negative");
        }
        const user=new User(null,email,balance);
        return await this.userRepository.create(user);
    }

    async findById(id:number):Promise<User | null>{
        return await this.userRepository.findById(id);
    }

    async updateBalance(userId:number,amount:number):Promise<void>{
        //hay que agregar validacion para que el balance no quede negativo
        
        return await this.userRepository.updateBalance(userId,amount);
    }
}
