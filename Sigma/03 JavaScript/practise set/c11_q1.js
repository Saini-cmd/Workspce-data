class User {
    constructor(nm, id, psw) {
        this.uname = nm;
        this.email = id;
        this.password = psw;
    }

    greet() {
        console.log(`Hi, My username is ${this.uname}`);
    }

    info() {
        console.log(`Username : ${this.uname}\nEmail address : ${this.email}\nPassword : ${this.password}`);
    }

    login(pass) {
        if (this.password == pass) console.log('Login successful');
        else console.log('Login failed');
    }
}

let u1 = new User('Sam_123', 'sam@gmail.com', 'JmH37tda')
u1.greet();
u1.info();
u1.login('ajWb34HB');
u1.login('JmH37tda');