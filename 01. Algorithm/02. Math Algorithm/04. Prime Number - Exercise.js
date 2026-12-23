// prime number
// first attempt
//
function isPrime1(n) {
    if (n <= 1) return false

    for(let i=2;i<n;i++) {
        if(n % i === 0) return false
    }
    return true
}

// console.log(isPrime1(2));

// Solution
function isPrime(n) {
    if (n <= 1) return false

    for(let i=2; i <= Math.sqrt(n); i++) {
        if(n % i === 0) return false
    }
    return true
}

console.log(isPrime(2));

// Analysing Big-O
// O(sqrt(n))

