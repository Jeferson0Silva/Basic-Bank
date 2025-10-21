import { BankAccount } from "./BankAccount";

export class VipAccount extends BankAccount {

    constructor(name: string, accountNumber: number){
        super(name, accountNumber)
    }

    vipDeposit = (balance: number): string => {
        const addBalance = balance + 10
        this.deposit(addBalance)
        return `Seu novo deposito ficou ${addBalance} reais`
    }
}