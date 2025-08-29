let x = 'apple';

let y = x + 30

console.log(x + 40);  //Both methods concatnate the number to the string
console.log(y);

console.log(typeof x + 40);     //This will print the type of x only i.e. 'string', then it will concatnate 40 to it i.e. 'string40'
console.log(typeof (x + 40));   //This will find type of whole 'x+40' as it is in brackets and the type will be 'string'
console.log(typeof y);          //This will work same as (x+40) and give type 'string'