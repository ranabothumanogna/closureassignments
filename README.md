Question 1: Closure-Based Counter Implementation
* Explain how closures are being used to encapsulate the counter variable.
1. count belongs only to the outer function and is not returned directly, so it cannot be accessed from outside.
2. The returned functions (increment, decrement) form a closure over the count variable.
3. These methods retain access to count even after createCounter() finishes running.
4. This makes count behave like a *private variable* — external code cannot change it directly, only through the functions provided.
Thus, closures are used to *protect* the count variable by giving controlled access to it while preventing direct modification.

* What happens if multiple counters are created using the same function? Provide examples to demonstrate this behavior.
1.Every time createCounter() is called, a new closure is created with a separate copy of the count variable.
2.Each counter instance has its own private count value.
3. Changing one counter does NOT affect the other counters.
4.They behave like independent objects, each holding their own state.
5.counter1 maintains its own count (starts at 0 → 1 → 2)
6.counter2 maintains a completely different count (0 → 1 → 0)
7.They do not share memory, because each call to createCounter() creates a *new closure environment.
  
Question 2: Simulating Private Variables with Closures
*How does the closure ensure that the balance variable is private?
1.The variable balance is declared inside the function but never returned directly.
2.The returned inner functions retain access to balance through a closure.
3.No external code can access or modify balance directly.
Result: balance becomes a truly private variable—accessible only through the methods provided.

*Modify the function to include a transactionHistory feature that stores all transactions and explain how closures enable this feature.
1.transactionHistory is defined inside the createBankAccount() function, so it is not accessible from outside.
2.Only the inner functions can access and modify it.
3.Closures ensure that the returned methods still remember the variables balance and transactionHistory.




