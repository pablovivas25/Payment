
import { UnitOfWork } from "../../application/interfaces/UnitOfWork.js";
import { MySQLUserRepository } from "./MySQLUserRepository.js";
import { MySQLTransactionRepository } from "./MySQLTransactionRepository.js";


export class MySQLUnitOfWork implements UnitOfWork{
    
    userRepository: MySQLUserRepository;
    transactionRepository: MySQLTransactionRepository;
    
    constructor(private connection:any){
        this.userRepository=new MySQLUserRepository(connection);
        this.transactionRepository=new MySQLTransactionRepository(connection);
    }

    async begin(): Promise<void> {
        await this.connection.beginTransaction();

    }
    async commit(): Promise<void> {
        await this.connection.commit();
        this.connection.release(); //libera la conexion
    }
    async rollback(): Promise<void> {
        await this.connection.rollback();
        this.connection.release(); //libera la conexion
    }
}