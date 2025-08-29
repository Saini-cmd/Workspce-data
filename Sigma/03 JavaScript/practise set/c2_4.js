let num = 19;

if ((num % 2 == 0) || (num % 3 == 0)) {
    if (num % 2 == 0) {
        console.log(num, 'is divisible by 2');
    }
    if (num % 3 == 0) {
        console.log(num, 'is divisible by 3');
    }
}
else {
    console.log(num, 'is not divisible by either 2 or 3');
}