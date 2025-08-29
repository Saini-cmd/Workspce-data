/*My approach is to split the string by spaces ' ', then obtain an array of words which can be used to generate random words

let first = 'Crazy Amazing Fire';
let second = 'Engines Foods Garments';
let third = 'Bros Limited Hub';

let num = (min, max) => {return Math.floor(Math.random() * (max - min + 1)) + min;}

console.log(`Business name : ${first.split(' ')[num(0, 2)]} ${second.split(' ')[num(0, 2)]} ${third.split(' ')[num(0, 2)]}`);

*/





//This approach uses objects with key value pair to achieve the same result

let first = {1:'Crazy', 2:'Amazing', 3:'Fire'};
let second = {1:'Engines', 2:'Foods', 3:'Garments'};
let third = {1:'Bros', 2:'Limited', 3:'Hub'};

let num = (min, max) => {return Math.floor(Math.random() * (max - min + 1)) + min;}

console.log(`Business name : ${first[num(1, 3)]} ${second[num(1, 3)]} ${third[num(1, 3)]}`);