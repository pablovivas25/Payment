import { UserRepository } from "../../domain/repositories/UserRepository.js";
import { TransactionRepository } from "../../domain/repositories/TransactionRepository.js";

export interface UnitOfWork{
    userRepository:UserRepository;
    transactionRepository:TransactionRepository;

    begin():Promise<void>;
    commit():Promise<void>;
    rollback():Promise<void>;
}

