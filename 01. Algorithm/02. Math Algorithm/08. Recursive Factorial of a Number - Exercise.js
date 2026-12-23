// first attempt
// formula n! = n*(n-1)*(n-2)*...*1
//
function recursivFactorial(n) {
    if (n===0) return 1;

    return n * recursivFactorial(n-1)
}

console.log(recursivFactorial(0));
console.log(recursivFactorial(1));
console.log(recursivFactorial(4));
console.log(recursivFactorial(5));

// Big-O is O(n)

