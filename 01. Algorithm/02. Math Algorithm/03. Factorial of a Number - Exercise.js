// fist attempt
// formula: n! = n*(n-1)*(n-2)*...*1
// factorial of a number

function factorial1(n) {
    let fc = n;

    for (let i=1;i<n;i++){ 
        // console.log(fc); 
        fc = fc * (n-i);
    }
    console.log(fc); 
}

// factorial(5);

// Solution
function factorial(n) {
    let fc = 1;

    for (let i=2;i<=n;i++){ 
        // console.log(fc); 
        fc = fc * i;
    }
    console.log(fc); 
}

factorial(0);
factorial(1);
factorial(5);

// Analysing Big-O
// O(n)

