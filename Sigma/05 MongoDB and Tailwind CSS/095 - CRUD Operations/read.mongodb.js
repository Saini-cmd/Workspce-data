// THEORY
/*
    The second part of this code demonstrates the "Read" operation in MongoDB.
    MongoDB provides various methods like `find()`, `findOne()`, and `find()` with conditions to retrieve documents from a collection.
    In the read operation, we typically query the database to retrieve data based on certain criteria.
    - `find()` retrieves multiple documents that match a query condition.
    - `findOne()` retrieves a single document matching the condition.
    - `toArray()` converts the result from a cursor to an actual array.
*/



// Switch to the 'crudDB' database again
use('crudDB')  // Switches to the 'crudDB' database where our 'students' collection is present.



/* THEORY
   The `find()` method is used to fetch all documents in the collection.
   Here, we are fetching all the documents from the 'students' collection and saving it to the variable 'x'.
   MongoDB returns a cursor, which we can use to iterate over the result set.
   To convert the cursor into an array (so that we can easily log or work with the data), we use `.toArray()`.
*/
let x = db.students.find();
// Fetch all documents from the 'students' collection.

console.log('\nList of students :\n', x.toArray())
// Convert the cursor result to an array and log the list of students in the console.



/* THEORY
   The `findOne()` method is used to retrieve a single document that matches the given criteria.
   In this case, we are looking for the first student whose marks are greater than 85.
   It returns a single document or null if no match is found.
*/
let y = db.students.findOne({ marks: { $gt: 85 } })
// Fetch the first student whose marks are greater than 85. The condition {$gt: 85} means 'greater than 85'.

console.log('\nFirst student with marks > 85 :\n', y)
// Log the student object that matches the condition, or null if no student is found.



/* THEORY
   The `find()` method with conditions can also be used to fetch documents that match specific criteria.
   Here, we are querying for students whose roll number is less than or equal to 18.
   We use the `$lte` operator, which stands for "less than or equal to".
   As with the previous example, we convert the cursor result to an array to log the documents.
*/
let z = db.students.find({ roll: { $lte: 18 } })
// Fetch all students whose roll number is less than or equal to 18. The condition {$lte: 18} means 'less than or equal to 18'.

console.log('\nList of students having roll no. <= 18 :\n', z.toArray())
// Log the list of students who have roll numbers less than or equal to 18. If no student matches, an empty array will be returned.
