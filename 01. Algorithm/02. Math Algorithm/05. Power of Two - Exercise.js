// Power of Two (2^n)
// fist attempt
function isPowerOfTwo1(n) {
    if (n <= 0) return false;
    if (n === 1) return true

    let result = n;
    for (let i=1;i<=n;i++) {
       if(result % 2 !== 0) return false

       result = result / 2;
       // console.log(result)
       if(result === 1) return true;
    }
}

// console.log(isPowerOfTwo1(1)); 
// console.log(isPowerOfTwo1(2)); 
// console.log(isPowerOfTwo1(5)); 

// Solution
function isPowerOfTwo(n) {
    if (n < 1) return false;

    while (n > 1) {
        if (n % 2 !== 0) return false;

        n = n / 2;
    }
    return true
}

console.log(isPowerOfTwo(1)); 
console.log(isPowerOfTwo(2)); 
console.log(isPowerOfTwo(5)); 

// Analysing Big-O
// O(logn)

// Solution 2
function isPowerOfTwoBitWise(n) {
    if (n < 1) return false;

    return (n & (n-1)) === 0 
}

console.log(isPowerOfTwoBitWise(1)); 
console.log(isPowerOfTwoBitWise(2)); 
console.log(isPowerOfTwoBitWise(5)); 

// Analysing Big-O
// O(1)




















