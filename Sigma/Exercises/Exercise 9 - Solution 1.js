//Function for faulty calculator

function FaultyCalculator(x, op, y) {
    const fops = { '+' : '-',
                   '*' : '+',
                   '-' : '/',
                   '/' : '**' }
    
    console.log('Value of X :', x);
    console.log('Value of Y :', y);

    let num = Math.random();
    if (num < 0.1) {
        let ans = eval(x + fops[op] + y);
        console.log(`Faulty Answer of ${x} ${op} ${y} = ${ans}\n`)
    }
    else {
        let ans = eval(x + op + y);
        console.log(`Answer of ${x} ${op} ${y} = ${ans}\n`)
    }
}




//Code to test that all conditions of faulty calculator are working properly

let a = 3;
let b = 5;
let c = ['+', '-', '*', '/'];
let d = 0;
for (let i = 0; i < 100; i++) {
    FaultyCalculator(a, c[d], b);
    d = (d+1) % 4;
}