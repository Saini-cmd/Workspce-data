function guess(x) {
    let num = Math.floor(Math.random() * (5 - 1 + 1)) + 1;

    if (x == num) {
        console.log(num, 'is correct number !!');
        return true;
    }
    else {
        console.log('Try again !!');
        return false;
    }
}


let a = 2;
let flag = false;

while (!flag) {
    flag = guess(a);
} 