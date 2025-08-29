import express from 'express';
import mongoose from 'mongoose';



const app = express();
const port = 3000;
const connection = await mongoose.connect('mongodb://localhost:27017/company');



const employeeSchema = new mongoose.Schema({
    name: String,
    salary: Number,
    language: String,
    city: String,
    isManager: Boolean
});

const employee = mongoose.model('employee', employeeSchema);



const names = ["Alice", "Bob", "Charlie", "David", "Eve"];
const langs = ["JavaScript", "Python", "Java", "Ruby", "C++"];
const cities = ["New York", "London", "Tokyo", "Paris", "Sydney"];
const mng = [true, false];

function getData(arr) {
    const randomInt = Math.floor(Math.random() * ((arr.length - 1) - 0 + 1)) + 0;
    return arr[randomInt];
}

function getSal() {
    return (Math.floor(Math.random() * (80 - 20 + 1)) + 20) * 1000;
}



app.use(express.static('public'));

app.get('/', (req, res) => {
    res.sendFile('public/index.html');
});

app.post('/', async (req, res) => {
    await employee.deleteMany({});

    let list = [];

    for (let i = 0; i < 10; i++) {
        let data = {
            name: getData(names),
            salary: getSal(),
            language: getData(langs),
            city: getData(cities),
            isManager: getData(mng)
        };

        list.push(data);
    }

    await employee.insertMany(list);

    res.send('Data generated successfully !!');
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});
