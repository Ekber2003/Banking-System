class BankAccount {
    private owner: string;
    private balance: number;
    private accountNumber: number;
    private static accountCounter = 1000;

    constructor(owner: string, initialBalance: number = 0) {
        this.owner = owner;
        this.balance = initialBalance;
        this.accountNumber = BankAccount.accountCounter++;
    }

    deposit(amount: number): void {
        if (amount <= 0) {
            console.log("Deposit amount must be positive");
            return;
        }
        this.balance += amount;
    }

    withdraw(amount: number): void {
        if (amount <= 0) {
            console.log("Withdraw amount must be positive");
            return;
        }
        if (amount > this.balance) {
            console.log("Insufficient funds");
            return;
        }
        this.balance -= amount;
    }

    getBalance(): number {
        return this.balance;
    }

    getOwner(): string {
        return this.owner;
    }

    getAccountNumber(): number {
        return this.accountNumber;
    }

    displayInfo(): string {
        return `Account: ${this.accountNumber} | Owner: ${this.owner} | Balance: $${this.balance}`;
    }
}
class SavingsAccount extends BankAccount {
    private interestRate: number;
    private withdrawCount: number = 0;

    constructor(owner: string, initialBalance: number, interestRate: number) {
        super(owner, initialBalance);
        this.interestRate = interestRate;
    }

    applyInterest(): void {
        const interest = this.getBalance() * this.interestRate;
        this.deposit(interest);
    }

    withdraw(amount: number): void {
        if (this.withdrawCount >= 2) {
            console.log("You have reached the monthly withdrawal limit (2).");
            return;
        }
        this.withdrawCount++;
        super.withdraw(amount);
    }

    displayInfo(): string {
        const base = super.displayInfo();
        return `${base} | Interest Rate: ${this.interestRate * 100}%`;
    }
}
class CheckingAccount extends BankAccount {
    private transactionFee: number;

    constructor(owner: string, initialBalance: number, transactionFee: number) {
        super(owner, initialBalance);
        this.transactionFee = transactionFee;
    }

    withdraw(amount: number): void {
        const total = amount + this.transactionFee;
        super.withdraw(total);
    }

    displayInfo(): string {
        const base = super.displayInfo();
        return `${base} | Fee: $${this.transactionFee}`;
    }
}
class BusinessAccount extends BankAccount {
    private loanLimit: number;

    constructor(owner: string, initialBalance: number, loanLimit: number) {
        super(owner, initialBalance);
        this.loanLimit = loanLimit;
    }

    requestLoan(amount: number): void {
        if (amount <= 0) {
            console.log("Loan amount must be positive.");
            return;
        }

        if (amount > this.loanLimit) {
            console.log(`Loan denied. Maximum allowed: $${this.loanLimit}`);
            return;
        }

        this.deposit(amount);
    }

    displayInfo(): string {
        const base = super.displayInfo();
        return `${base} | Loan Limit: $${this.loanLimit}`;
    }
}
const acc1 = new SavingsAccount("Emma", 1000, 0.05);
const acc2 = new CheckingAccount("Liam", 500, 2);
const acc3 = new BusinessAccount("Ava Corp", 0, 5000);

acc1.deposit(100);
acc2.withdraw(50);
acc3.requestLoan(3000);
acc1.applyInterest();


console.log(acc1.displayInfo());
console.log(acc2.displayInfo());
console.log(acc3.displayInfo());