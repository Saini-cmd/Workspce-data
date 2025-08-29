function average(a, b, c, d) {
    let ans = (a + b + c + d) / 4;
    console.log(`Average is : ${ans}`);
}

let arr = [16, 5, 11, 9];
console.log(arr);
average(...arr);