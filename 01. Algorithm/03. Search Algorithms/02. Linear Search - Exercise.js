// first attempt
function indexOfLinearSearch(array, target) {
    for (let i = 0; i < array.length; i++) {
        if (target === array[i]) return i
    }
    return -1
}

const array = ['a','b','c','d','t'];
const array2 = [-5,2,10,4,6];

console.log(indexOfLinearSearch(array, 't')); 
console.log(indexOfLinearSearch(array, 'a')); 


console.log(indexOfLinearSearch(array2, 10)); 
console.log(indexOfLinearSearch(array2, 6)); 
console.log(indexOfLinearSearch(array2, 20)); 

// analysing time complexity of Big-O
// O(n) - linear
