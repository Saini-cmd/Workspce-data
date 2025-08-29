//'for' loop

let a = 5;

for (let i = 1; i < 11; i++) {
    console.log(a, 'x', i, '=', a*i);
}
console.log();





//'for-of' loop, used for strings and arrays

let b = "apple";

for (const j of b) {
    console.log(j);
}
console.log();





//'for-in' loop, used for objects

let c = {name: 'james', age: 34, salary: 25000};

for (const key in c) {
    console.log(key);
    console.log(c[key]);
}
console.log();





//'while' loop

let p = 1;

while (p < 11) {
    console.log(p);
    p += 2;
}
console.log();





//'do-while' loop

let r = 10;

do {
    console.log(r);
    r += 5;
} while (r <= 50);
console.log();




let x = 20;

for (let i = 2; i <= x; i += 2) {
    process.stdout.write(`${i}  `);      //Use this function to print without newline
}