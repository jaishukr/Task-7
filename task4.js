let account = {
  name: "Naveen",
  balance: 50000
};

account.balance += 10000;
console.log("After Deposit: ₹" + account.balance);

account.balance -= 5000;
console.log("After Withdrawal: ₹" + account.balance);

console.log("Current Balance: ₹" + account.balance);

if (account.balance < 20000) {
  console.log("Balance is below ₹20,000");
} else {
  console.log("Balance is above ₹20,000");
}

console.log("Account Details:");
console.log(account);