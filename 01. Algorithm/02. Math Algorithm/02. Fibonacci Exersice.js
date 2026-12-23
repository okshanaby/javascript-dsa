// first attempt
function fibonacci1(n, sequence) {
    // formula:
    // f(n) = f(n-1) + f(n-2)
    
    let firstTwoNumbers = []
    
    const second = n - 1;
    const first = n - 2;
    
    const finalFirst = sequence[first];
    const finalSecond = sequence[second]
    
    firstTwoNumbers = [finalFirst, finalSecond];

    console.log(firstTwoNumbers);
    const results = finalFirst + finalSecond;

    console.log(results)
    return firstTwoNumbers;
}

// const sequence = [0, 1, 1, 2, 3, 5, 8, 13, 21, 34];

// fibonacci1(7, sequence)

// Implementing algorithm solution
function fibonacci2(n){
    let sequence = [0,1];

    for(let i=2; i < n; i++){
        sequence[i] = sequence[i-1] + sequence[i-2] 
    }

    return sequence;
}

fibonacci2(2)

// Analysing time complexity
function fibonacci2(n){
    let sequence = [0,1]; // O(1)

    for(let i=2; i < n; i++){
        sequence[i] = sequence[i-1] + sequence[i-2] // O(n)
    }

    return sequence; // O(1) 
}

// O(1)+ O(n)+O(1)
// O(1+n+1)
// O(2+n)
// O(n)


