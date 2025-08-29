//Variables in js can hold any type of data, there is no need to define the data type of a variable in js

var a = 10;   //Original A
let b = 55;   //Original B

{   //Insider block
    var a = "dog";   //Original A
    let b = "cat";   //New B, but below line will access Original B
    console.log(a);  // b = "cat"  <- This access Original B
    console.log(b);
}

console.log();
console.log(a);
console.log(b);
console.log();

//use "let" as more as possible than "var"

//variables without var, let or const will behave like global variables
//they will be accessible feom anywhere in the program, regardless where they are created

//variable names can have alphabts, numbers, underscore(_) and dollar sign($)
//names cannot begin with number and are case sensitive


let x = [1, 2, 3, 4];
let y = {a : 10, b : 20, c : 30};
let z = "apple";
console.log(x);
console.log(y);
console.log(z);

//In y, the keys dont need quotes if they follow "variable naming rules"
//But if they dont or they have space in them, then quotes are needed