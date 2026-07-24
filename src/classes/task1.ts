class BankAccount{
    readonly accountId:string;
    private balance : number;

    constructor(accountId : string, balance:number){
        this.accountId = accountId;
        this.balance=balance;
    }

    deposit(amount:number) : void{
        this.balance += amount;
    }
    withdraw(amount : number):void{
        if (amount <= this.balance) {
            this.balance -= amount;
        } else {
            console.log("Insufficient balance");
        }
    }
    getBalance() : number{
        return this.balance;
    }
}

const acnt1= new BankAccount("Ac001", 1000);


acnt1.deposit(500);

console.log(acnt1.getBalance());

//Compile Error
console.log(acnt1.balance);