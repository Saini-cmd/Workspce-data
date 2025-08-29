const express = require('express')
const { MongoClient } = require('mongodb');
const bodyParser = require('body-parser')
const dotenv = require('dotenv')
const cors = require('cors')



const app = express()
const port = 3000
dotenv.config()
const url = process.env.DB_URI;
const client = new MongoClient(url);
const dbName = process.env.DB_NAME;
client.connect()

app.use(bodyParser.json())
app.use(cors())



app.get('/', async (req, res) => {
    const db = client.db(dbName);
    const collection = db.collection('passwords');
    const data = await collection.find({}).toArray();
    res.json(data);
    console.log('GET : All login details fetched from the database.');
})

app.post('/', async (req, res) => {
    const item = req.body;
    const db = client.db(dbName);
    const collection = db.collection('passwords');
    console.log(item);
    await collection.insertOne(item);
    res.send({ success: true });
    console.log('POST : New login details added to the database.');
})

app.delete('/', async (req, res) => {
    const item = req.body;
    const db = client.db(dbName);
    const collection = db.collection('passwords');
    await collection.deleteOne(item);
    res.send({ success: true });
    console.log('DELETE : Login details removed from the database.');
})

app.listen(port, () => {
    console.log(`Example app listening on http://localhost:${port}/ `)
})
