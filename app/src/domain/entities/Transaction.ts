export class Transaction{
    
    constructor(
        public readonly id: number | null,
        public readonly fromUserId: number,
        public readonly toUserId: number,
        public readonly amount: number,
        public statusId:number,
        public readonly createdAt: Date
    ){}
}