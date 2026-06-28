function analyzeNumber(n) {
    console.log("Analyzing Number: " + n);

    // 1. Find the sum of first n numbers
    let sumOfN = 0;
    for (let i = 1; i <= n; i++) {
        sumOfN += i;
    }
    console.log("Sum of first " + n + " numbers: " + sumOfN);

    // 2. Print table of n
    console.log("Table of " + n + ":");
    for (let i = 1; i <= 10; i++) {
        console.log(n + " x " + i + " = " + (n * i));
    }

    // 3. Check if it is a prime number
    let isPrime = true;
    if (n <= 1) {
        isPrime = false;
    } else {
        for (let i = 2; i < n; i++) {
            if (n % i === 0) {
                isPrime = false;
                break; // Stop loop if a factor is found
            }
        }
    }
    if (isPrime) {
        console.log(n + " is a Prime number.");
    } else {
        console.log(n + " is NOT a Prime number.");
    }

    // 4. Print all its factors
    let factors = "";
    for (let i = 1; i <= n; i++) {
        if (n % i === 0) {
            factors += i + " ";
        }
    }
    console.log("Factors of " + n + ": " + factors);

    // 5. Find sum of all digits of the number
    let tempForSum = n;
    let sumOfDigits = 0;
    while (tempForSum > 0) {
        let digit = tempForSum % 10;      // Get the last digit
        sumOfDigits += digit;             // Add it to the total
        tempForSum = Math.floor(tempForSum / 10); // Remove the last digit
    }
    console.log("Sum of digits: " + sumOfDigits);

    // 6. Check if it is an Armstrong number (sum of digits raised to power 3)
    let tempForArmstrong = n;
    let armstrongSum = 0;
    while (tempForArmstrong > 0) {
        let digit = tempForArmstrong % 10;
        armstrongSum += (digit * digit * digit); // Raised to the power of 3
        tempForArmstrong = Math.floor(tempForArmstrong / 10);
    }
    
    if (armstrongSum === n) {
        console.log(n + " is an Armstrong number.");
    } else {
        console.log(n + " is NOT an Armstrong number.");
    }
    console.log("\n"); // Add a blank line for readability
}

// "variables to check"
let Var1 = 139; 
let Var2 = 153; 
let Var3 = 7;   

analyzeNumber(Var1);
analyzeNumber(Var2);
analyzeNumber(Var3);
