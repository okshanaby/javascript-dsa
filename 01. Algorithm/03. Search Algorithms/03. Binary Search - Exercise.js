// first attempt
function binarySearch1(arr, target) {
    let currentIndex = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[currentIndex] === target) return currentIndex;

        const midIndex = Math.floor(arr.length / 2);
        const firstHalf = arr.slice(0, midIndex - 1);
        const secondHalf = arr.slice(midIndex);
        // currentIndex = midIndex;

        if (target === arr[midIndex]) return arr[midIndex];
        if (target > arr[midIndex]) {
            arr = secondHalf;
        } else {
            arr = firstHalf;
        }
    }
    return -1;
}

const ourArr = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
let arr2 = [-5, 2, 4, 6, 10];
// console.log("🚀🚀🚀 Binary Search1(Our Arr, 7): ", binarySearch1(ourArr, 7));
// console.log("🚀🚀🚀 Binary Search1(Arr2, 10): ", binarySearch1(arr2, 10));

// Solution
function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left <= right) {
    const midIndex = Math.floor((left + right) / 2);

    if (arr[midIndex] === target) {
      return midIndex; // Returns 4
    } else if (target > arr[midIndex]) {
      left = midIndex + 1;
    } else {
      right = midIndex - 1;
    }
  }

  return -1;
}

console.log(binarySearch([-5, 2, 4, 6, 10], 10))
console.log(binarySearch([-5, 2, 4, 6, 10], 6))
console.log(binarySearch([-5, 2, 4, 6, 10], 20))

// Big-O: Time complexity = O(logn)
