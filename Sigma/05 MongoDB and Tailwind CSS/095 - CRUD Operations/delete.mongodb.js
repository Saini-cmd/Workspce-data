// THEORY
/*
    The final part of this code demonstrates the "Delete" operation in MongoDB.
    MongoDB provides two primary methods for deleting documents: `deleteOne()` and `deleteMany()`.
    - `deleteOne()` deletes the first document that matches the specified condition.
    - `deleteMany()` deletes all documents that match the condition.
    These methods are used when we want to remove documents from a collection.
    After performing a delete operation, we can query the collection to verify the changes.
*/



// Switch to the 'crudDB' database again
use('crudDB')  // Switches to the 'crudDB' database where our 'students' collection is present.



/* THEORY
   The `deleteOne()` method is used to delete a single document that matches the specified condition.
   Here, we are deleting the student with the name 'James'. Only the first matching document will be deleted.
*/
db.students.deleteOne({ name: 'James' })
// Delete the first student document where the name is 'James'. Only one document will be deleted.



/* THEORY
   The `deleteMany()` method is used to delete all documents that match the given condition.
   In this case, we are deleting all students whose roll number is greater than 16 and less than 19.
   The `$gt` operator means "greater than" and `$lt` means "less than", so we are targeting roll numbers 17 and 18.
*/
db.students.deleteMany({ roll: { $gt: 16, $lt: 19 } })
// Delete all students whose roll number is greater than 16 but less than 19. This will delete students with roll numbers 17 and 18.



/* THEORY
   After performing the delete operations, we use the `find()` method to verify the changes.
   We fetch all students and log the updated list to the console.
   The deleted students should no longer appear in the list.
*/
let x = db.students.find();
// Fetch all documents from the 'students' collection to see the updated list of students after deletion.

console.log('\nList of students :\n', x.toArray())
// Log the list of students after the delete operations, showing the final state of the collection (without the deleted students).
