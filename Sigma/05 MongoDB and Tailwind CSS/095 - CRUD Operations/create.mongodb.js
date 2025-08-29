// THEORY
/*
    The first part of this code demonstrates the "Create" operation in MongoDB.
    In MongoDB, we use the insertOne() and insertMany() methods to add single or multiple documents to a collection.
    These methods will insert the given data into the collection.
    The create operation is essential for adding data into your database so it can be used in other CRUD operations (Read, Update, Delete).
*/



// Switch to the database called 'crudDB' (if it doesn't exist, MongoDB will create it)
use('crudDB')  // Select the 'crudDB' database. If it doesn't exist, MongoDB creates it on the fly when data is added.



/* THEORY
   MongoDB's `createCollection()` method is used to create a new collection within the database.
   However, MongoDB will automatically create a collection for you if it doesn't exist when inserting data. So, explicitly creating a collection is optional.
*/
db.createCollection('students')  // Create a new collection called 'students' to store student data.



/* THEORY
   Insert a single document into the 'students' collection.
   `insertOne()` takes one document (an object in this case) and adds it to the collection.
   The document can be any valid object, and MongoDB will store it as a record.
*/
db.students.insertOne({ name: 'James', marks: 78, roll: 14 })
// Insert a single document with student details. 'name' is the student's name, 'marks' is the grade, and 'roll' is the roll number.



/* THEORY
   Insert multiple documents into the 'students' collection.
   `insertMany()` takes an array of documents and inserts them all at once.
   This method is useful when you want to add multiple records in one operation.
   It returns a result with information about how many documents were successfully inserted.
*/
db.students.insertMany([
    { "name": "Emma", "marks": 85, "roll": 15 },
    { "name": "Olivia", "marks": 62, "roll": 16 },
    { "name": "Noah", "marks": 76, "roll": 17 },
    { "name": "Ava", "marks": 90, "roll": 18 },
    { "name": "Liam", "marks": 59, "roll": 19 },
    { "name": "Sophia", "marks": 91, "roll": 20 },
    { "name": "Jackson", "marks": 70, "roll": 21 },
    { "name": "Isabella", "marks": 87, "roll": 22 },
    { "name": "Mason", "marks": 80, "roll": 23 }
])
// Insert multiple student documents. Each document contains the student's name, marks, and roll number.
