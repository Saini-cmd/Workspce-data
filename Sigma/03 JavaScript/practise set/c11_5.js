class ComplexNum {
    #real;
    #imaginary;

    constructor(rl, img) {
        this.#real = rl;
        this.#imaginary = img;
    }

    get showReal() {
        return this.#real;
    }

    get showImaginary() {
        return this.#imaginary;
    }

    set putReal(val) {
        this.#real = val;
    }

    set putImaginary(val) {
        this.#imaginary = val;
    }

    show() {
        console.log(this.#real + ' + ' + this.#imaginary + 'i');
    }
}

let x = new ComplexNum(2, 3);
x.show();
console.log('Real part of X :', x.showReal);
console.log('Imaginary part of X :', x.showImaginary);

x.putReal = 6;
x.putImaginary = 5;
console.log('\nValue updated !!\n');

x.show();
console.log('Real part of X :', x.showReal);
console.log('Imaginary part of X :', x.showImaginary);