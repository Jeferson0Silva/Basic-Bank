import { BankAccount } from "./BankAccount";

export class CompanyAccount extends BankAccount {

    constructor(name: string, accountNumber: number){
        super(name, accountNumber)
    }

    getLoan = (balance: number): string => {
        this.setBalance(balance)
        return `Você fez um emprestimo de ${balance} reais`
    }
}