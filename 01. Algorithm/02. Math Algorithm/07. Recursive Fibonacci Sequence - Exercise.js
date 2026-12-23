// solution

function recursiveFib(n) {
    if(n<2) return n;

    return recursiveFib(n-1) + recursiveFib(n-2);
}

console.log(recursiveFib(0));
console.log(recursiveFib(1));
console.log(recursiveFib(6));

// recurcive time complexity
// each call calls 2 funcion of the iteration
// so 2^n
// O(2^n) - perfomance is horible

