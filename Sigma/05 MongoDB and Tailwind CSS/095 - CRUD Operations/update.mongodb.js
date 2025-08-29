// THEORY
/*
    The third part of this code demonstrates the "Update" operation in MongoDB.
    MongoDB provides several update methods, such as `updateOne()`, `updateMany()`, and `replaceOne()`.
    These methods allow us to modify existing documents in a collection based on certain conditions.
    - `updateOne()` updates a single document that matches the specified condition.
    - `updateMany()` updates all documents that match the given condition.
    - `replaceOne()` completely replaces a document with a new document.
*/



// Switch to the 'crudDB' database again
use('crudDB')  // Switches to the 'crudDB' database where our 'students' collection is present.



/* THEORY
   The `updateOne()` method is used to update a single document that matches the specified condition.
   In this case, we are updating the student with the name 'Mason' and changing his marks to 93.
   - The first argument is the condition (find the document where name is 'Mason').
   - The second argument is the update operation, in this case using `$set` to set the new marks.
*/
db.students.updateOne({ name: 'Mason' }, { $set: { marks: 93 } })
// Find the student with the name 'Mason' and set his marks to 93. Only the first matching document will be updated.



/* THEORY
   The `updateMany()` method is used to update all documents that match the specified condition.
   Here, we are updating all students whose roll number is greater than or equal to 20.
   The `$inc` operator is used to increment the value of a field (in this case, marks) by a specified amount.
*/
db.students.updateMany({ roll: { $gte: 20 } }, { $inc: { marks: 3 } })
// Find all students whose roll number is greater than or equal to 20, and increment their marks by 3.



/* THEORY
   The `replaceOne()` method completely replaces a single document with a new document.
   Here, we are replacing the document where the student's name is 'Emma' with a new document.
   - The first argument is the condition (find the document where name is 'Emma').
   - The second argument is the new document, which will replace the existing one entirely.
*/
db.students.replaceOne({ name: 'Emma' }, { name: 'Anne', marks: 82, roll: 15 })
// Replace the student document with name 'Emma' with a new document: {name: 'Anne', marks: 82, roll: 15}.



/* THEORY
   After performing the update operations, we use the `find()` method to verify the changes.
   We fetch all students and log the updated list to the console.
*/
let x = db.students.find();
// Fetch all documents from the 'students' collection to see the updated list of students.

console.log('\nList of students :\n', x.toArray())
// Log the list of students after the updates, showing the final state of the collection.
