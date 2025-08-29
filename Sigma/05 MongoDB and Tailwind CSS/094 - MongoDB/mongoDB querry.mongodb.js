// Theory:
// MongoDB is a NoSQL database, meaning it doesn't use the traditional tabular structure like SQL databases.
// Instead of tables, it uses collections to store documents (similar to rows in SQL but more flexible).
// Here, we are querying a collection to find users with a specific age condition and all users in the database.
// MongoDB uses a query language that's similar to SQL, but it's JSON-like and doesn't require joins for many operations.

use("demo"); // Switches to the 'demo' database in MongoDB.





// Theory:
// The `find()` method in MongoDB is used to search for documents in a collection, much like the SELECT statement in SQL.
// The `count()` method gives the number of documents that match the criteria.
// In SQL, you might use a `WHERE` clause and `COUNT()` function to get a similar result.

const old = db.getCollection('users').find({ age: { $gt: 50 } }).count();  // Finds users older than 50 and counts them.
console.log(`${old} users are older than 50`); // Prints the number of users older than 50.





// Theory:
// The `find()` method can also be used without conditions to get all documents in a collection, 
// similar to a `SELECT *` in SQL. MongoDB queries return a cursor to the data, 
// which can then be iterated over or used to retrieve results.

const all = db.getCollection('users').find();  // Fetches all documents (users) from the 'users' collection.
console.log('\nList of all users :\n', all);  // Prints out all users in the collection. The data will be shown as a cursor object.
