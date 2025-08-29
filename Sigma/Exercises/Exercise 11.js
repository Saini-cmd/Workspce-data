let num = 5;



//Factorial using 'reduce' function

function factReduce(number) {
    let arr1 = Array.from(Array(number + 1).keys());
    let arr2 = arr1.slice(1);
    let fact = arr2.reduce((x, y) => {
        return x*y;
    });
    return fact;
}

console.log(`Factorial of ${num} using 'reduce' function : ${factReduce(num)}`);



//Factorial using 'for' loop

function factFor(number) {
    let ans = 1;
    for (let i = 1; i <= number ; i++) {
        ans *= i;
    }
    return ans;
}

console.log(`Factorial of ${num} using 'for' function : ${factFor(num)}`);