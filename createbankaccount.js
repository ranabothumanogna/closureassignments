function createBankAccount(startingBalance = 0) {
  // private state inside closure
  let balance = Number(startingBalance) || 0;
  const transactionHistory = [];

  function record(type, amount, note = "") {
    const entry = {
      date: new Date().toISOString(),
      type,
      amount,
      balanceAfter: balance,
      note
    };
    transactionHistory.push(entry);
  }

  return {
    deposit(amount) {
      amount = Number(amount);
      if (isNaN(amount) || amount <= 0) {
        console.log("Deposit amount must be positive.");
        return;
      }
      balance += amount;
      record("deposit", amount);
      console.log(Deposited: ${amount});
    },

    withdraw(amount) {
      amount = Number(amount);
      if (isNaN(amount) || amount <= 0) {
        console.log("Withdrawal amount must be positive.");
        return;
      }
      if (amount > balance) {
        console.log("Insufficient balance");
        record("failed-withdrawal", amount, "Insufficient funds");
        return;
      }
      balance -= amount;
      record("withdrawal", amount);
      console.log(Withdrawn: ${amount});
    },

    // safe read-only access
    getBalance() {
      return balance;
    },

    // return a shallow copy so external code can't mutate the internal array
    getTransactionHistory() {
      return transactionHistory.slice();
    }
  };
}
