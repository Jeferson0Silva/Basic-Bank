import { CompanyAccount } from './class/CompanyAccount';
import { PeopleAccount } from './class/PeopleAccount';

//const peopleAccount: PeopleAccount = new PeopleAccount(1, 'jeff', 1)  
//console.log(peopleAccount);
//peopleAccount.deposit()

const companyAccount: CompanyAccount = new CompanyAccount('jefinho', 2)
console.log(companyAccount.getLoan(5));
console.log(companyAccount.withdraw(3));


