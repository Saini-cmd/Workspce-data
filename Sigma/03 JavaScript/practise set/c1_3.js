const a = 15;
console.log(a);
a = 20;             //Cannot be done for const variable
console.log(a);    //This will give error as we are reassigning to a const variable

const obj = {'name': 'john'};
console.log(obj);
obj = {'number': 4886};    //This will give same error for const objects too
console.log(obj);