import { BankAccount } from "./BankAccount";

export class CompanyAccount extends BankAccount {

    constructor(name: string, accountNumber: number){
        super(name, accountNumber)
    }

    getLoan = (balance: number): void => {
        this.getBalance(balance)
    }
}