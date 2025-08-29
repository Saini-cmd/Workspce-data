class ComplexNum {
    constructor(rl, img) {
        this.real = rl;
        this.imaginary = img;
    }

    show() {
        console.log(this.real + ' + ' + this.imaginary + 'i');
    }

    add(num) {
        if (num instanceof ComplexNum) {
            let a = this.real + num.real;
            let b = this.imaginary + num.imaginary;
            return new ComplexNum(a, b);
        }
        else {
            console.log('Invalid operands');
        }
    }
}

let x = new ComplexNum(2, 3);
x.show();

let y = new ComplexNum(5, 2);
y.show();

let z = x.add(y);
z.show();

