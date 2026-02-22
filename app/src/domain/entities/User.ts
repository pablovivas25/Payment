export class User{

    constructor(
        public readonly id:number| null,
        public email:string,
        public balance:number
    ){}

    debit(amount:number){
        if(this.balance<amount){
            throw new Error("Insufficient balance");
        }
        this.balance-=amount;
    }

    credit(amount:number){
        this.balance+=amount;
    }
}

