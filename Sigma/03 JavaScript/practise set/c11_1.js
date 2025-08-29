class ComplexNum {
    constructor(rl, img) {
        this.real = rl;
        this.imaginary = img;
    }

    show() {
        console.log(this.real + ' + ' + this.imaginary + 'i');
    }
}

let x = new ComplexNum(2, 3);
x.show();