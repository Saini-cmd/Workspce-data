let arr = [1, 2, 3, 4, 5, 6];

let fact = arr.reduce((x, y) => {
    return x*y;
})

console.log(`Factorial of ${arr[arr.length-1]} : ${fact}`);