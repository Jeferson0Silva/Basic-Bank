import { VipAccount } from './class/VipAccount';
import { CompanyAccount } from './class/CompanyAccount';
import { PeopleAccount } from './class/PeopleAccount';

const vidAccount: VipAccount = new VipAccount('yoda', 1)
console.log(vidAccount);
console.log(vidAccount.vipDeposit(10));
vidAccount.getBalance()

const companyAccount: CompanyAccount = new CompanyAccount('jeferson', 2)
console.log(companyAccount);
console.log(companyAccount.getLoan(10));

const peopleAccount: PeopleAccount = new PeopleAccount(1, 'jeff', 3)  
console.log(peopleAccount);
peopleAccount.deposit(3)
