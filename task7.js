let balance = 100000;

console.log("ATM Menu");
console.log("1. Balance");
console.log("2. Deposit");
console.log("3. Withdraw");
console.log("4. Exit");

let choice = Number(prompt("Enter your choice (1-4):"));

switch (choice) {

    case 1:
        console.log("Current Balance: ₹" + balance);
        break;

    case 2:
        let deposit = Number(prompt("Enter deposit amount:"));
        balance += deposit;
        console.log("Deposit Successful");
        console.log("Current Balance: ₹" + balance);
        break;

    case 3:
        let withdraw = Number(prompt("Enter withdrawal amount:"));

        if (withdraw <= balance) {
            balance -= withdraw;
            console.log("Withdrawal Successful");
            console.log("Current Balance: ₹" + balance);
        } else {
            console.log("Insufficient Balance");
        }
        break;

    case 4:
        console.log("Thank you for using the ATM");
        break;

    default:
        console.log("Invalid Choice");
}