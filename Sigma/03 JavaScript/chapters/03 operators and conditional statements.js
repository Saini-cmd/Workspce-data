// There are mainly 4 types of operators in js : Arithemetic, Assignment, Comparison, logical

//This is a single line comment

/* This is
a multi-line
comment */

// 'if' statement
let x = true;
if (x) {        //This is first if block
    console.log('Hello');
}

let y = 12;
if (x) {       //This is another 'if' block, it is indepedent of the first 'if' block
    console.log('Bye'); 
}
console.log();



// 'if-else' statement
let num = 16;
if (num < 20) {
    console.log('Number is less than 20');
}
else {
    console.log('Number is less than 20');
}
console.log();



//'if - else if - else' statement
let a = 9;
if (a % 2 == 0) {
    console.log(a, 'is divisible by 2');
}
else if (a % 3 == 0) {
    console.log(a, 'is divisible by 3');
}
else if (a % 5 == 0) {
    console.log(a, 'is divisible by 5');
}
else {
    console.log('else block executed')
}
console.log();

//In above code, only 1 statement will be executed
//In any if, if-else or if - else if - else ladder, only one statement is executed from that ladder



//Ternary operator
// (condition) ? {true block} : {false block};
let val = (4 < 9) ? console.log('yes') : console.log('no');