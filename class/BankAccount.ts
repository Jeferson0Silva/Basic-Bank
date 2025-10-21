export abstract class BankAccount {
    private readonly name: string
    private readonly accountNumber: number
    private balance: number = 0 
    private status: boolean = true

    constructor(name: string, accountNumber: number){
        this.name = name
        this.accountNumber = accountNumber
    }

    getBalance = (balance: number): void => {
        this.balance = this.balance + balance
        console.log(`Você pegou um emprestimo de ${balance} reais`)
    }

    deposit = (balance: number): string => {
        if(this.validateStatus()){
            this.balance = balance + this.balance
            return `Você depositou ${balance} reais`
        }

        throw new Error('Essa conta não existe')
    }

    withdraw = (balance: number): string => {
        if(this.validateStatus() && this.balance >= balance){
            this.balance = this.balance - balance
            return `Você sacou ${balance} reais`
        } 
        
        throw new Error('Saldo insulficiente')
    }

    private validateStatus = (): boolean => {
        if(this.status){
            return this.status
        }

        throw new Error('Conta invalida')
    }
}
