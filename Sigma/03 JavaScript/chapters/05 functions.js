//This is an example of a normal fuction in js

function myfunc(x) {
    let sum = 0;
    for (let i = 1; i <= x; i++) {
        sum += i;
    }
    return sum;
}

let a = 5;
console.log(`Sum of first ${a} natural numbers : `, myfunc(a));
console.log();







//This is an 'Arrow function' in js
// Here, () is for parameters and {} is for function definition 

const sqrt = (y) => {return y**0.5};

let b = 9;
console.log(`Square root of ${b} is`, sqrt(9));
console.log();







//Arrow functions are useful as they provide flexibility in code
//Here we can pass function as a parameter to another function using arrow functions

//Creating an arrow function 'func1'
let func1= (z) => {return `${z} is from arrow function, `};

//Passing 'func1' function as parameter to 'func2' function
//We use 'show' as the name for the arrow function that we pass as argument
function func2(p, q, show) {   
    console.log(show(p) + `and ${q} is from normal function`);
}

func2(99, 55, func1);
console.log();








//In js functions, primitive data types are passed by value and objects, lists and functions are passed by reference

//This function shows pass by value nature of primitive data types
function mix(i) {
    i += 10;
    console.log(i);
}

let p = 24;
mix(p);           //Value changes inside the function do not change the original value
console.log(p);   //Value of p is still 24

let q = 'apple';
mix(q);           //Here again the same logic
console.log(q);   //Value of q is still 'apple'


//This function shows pass by reference nature of objects, list and functions
function remix(i) {
    i.phone = 7614851;
    console.log(i);
}
let r = {name : 'sam'};
remix(r);             //This will change the values of original object
console.log(r);       //Changes will be reflected outside function too
