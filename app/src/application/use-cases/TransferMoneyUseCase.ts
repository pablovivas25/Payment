import { User } from "../../domain/entities/User.js";
import {Transaction} from "../../domain/entities/Transaction.js";
import {TransactionStatus} from "../../domain/entities/TransactionStatus.js";
import {TransactionStatusEnum} from "../../domain/enums/TransactionStatusEnum.js";
import {TransactionRepository} from "../../domain/repositories/TransactionRepository.js";
import {UserRepository} from "../../domain/repositories/UserRepository.js";
import { UnitOfWork } from "../interfaces/UnitOfWork.js";


export class TransferMoneyUseCase{

    constructor(
        private unitOfWork:UnitOfWork
    ){}

    async execute(fromUserId:number,toUserId:number,amount:number):Promise<Transaction>{
        
        await this.unitOfWork.begin();

        try{
            if(amount<0){
                throw new Error("Amount must be greater than o");
            }

            if(fromUserId===toUserId){
                throw new Error("Cannot transfer to the same user");
            }

            const fromUser=await this.unitOfWork.userRepository.findById(fromUserId);
            const toUser=await this.unitOfWork.userRepository.findById(toUserId);

            if(!fromUser || !toUser){
                throw new Error("User not found");
            }

            if(fromUser.balance<amount){
                throw new Error("Insufficient balance");
            }

            const transaction=new Transaction(null,fromUserId,toUserId,amount,TransactionStatusEnum.PENDING,new Date());

            const createTx= await this.unitOfWork.transactionRepository.create(transaction);

        
            fromUser.debit(amount);
            toUser.credit(amount);
            await this.unitOfWork.userRepository.updateBalance(fromUserId,fromUser.balance);
            await this.unitOfWork.userRepository.updateBalance(toUserId,toUser.balance);
            await this.unitOfWork.transactionRepository.update(createTx.id!,TransactionStatusEnum.COMPLETED);
            await this.unitOfWork.commit();
            return createTx;
        }catch(error){
            await this.unitOfWork.rollback();
            throw error;
        }
    }
}