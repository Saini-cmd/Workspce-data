let x = 'Java script'    //Strings can be created using single quotes (''), doubble quotes (""), and backtics (``)

//Strings are indexed starting from 0
//Strings are immutable and cannot be changed once created

x[5] = 'Z';     //This will not work
console.log(x);



//All string functions create and return a new modified string, and the original string is unchanged

//All these functions will return new strings

console.log(x[2]);
console.log(x.length);
console.log(x.toUpperCase());
console.log(x.toLowerCase());
console.log(x.slice(2, 7));
console.log(x.replace('Java', 'Type'));
console.log(x.split(' '));            //This will return array of strings



//We can use template literals to define a string with variables

let age = 35;
let line = `The age of man is ${age} years`;
console.log(line);



//We can use escape sequence character (\) to insert (') and (") in a string
//This is not needed in strings created using backtics
// (\n) adds new line, (\t) adds tab space, (\') and (\") add respective quotes