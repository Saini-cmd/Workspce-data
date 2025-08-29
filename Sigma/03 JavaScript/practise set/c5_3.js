let arr = [10, 34, 50, 23, 74, 40, 20, 88, 59, 90]

let newArr = arr.filter((x) => {
    if (x%10 == 0) return x
});

console.log(`Array of elements divisible by 10 : [${newArr}]`);