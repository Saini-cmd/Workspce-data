import mongoose from "mongoose"; // Import the mongoose library to work with MongoDB

// Theory:
// Mongoose schemas define the structure of the documents that will be stored in a MongoDB collection.
// Each field in the schema corresponds to a property in the documents. Mongoose also provides 
// options to define field types, default values, validation, and custom methods.

// Creating a new schema for the 'user' collection in the MongoDB database
const userSchema = new mongoose.Schema({
    name: String, // The 'name' field is a string. It will store the name of the user.
    post: String, // The 'post' field is a string. It will store the user's job title.
    dept: String, // The 'dept' field is a string. It will store the user's department.

    // Theory:
    // The 'age' field is a number with validation. It must be between 18 and 65.
    // The 'min' and 'max' properties ensure the age stays within the allowed range.
    age: {
        type: Number, // The field should be a number
        min: 18, // Minimum allowed value is 18
        max: 65 // Maximum allowed value is 65
    },

    salary: Number // The 'salary' field is a number. It will store the user's salary.
});





// Theory:
// Custom methods can be defined on the schema to add additional behavior to your model.
// Here, we're adding a 'speak' method that will generate a greeting message for a user
// when called. It is available to be used on any document created from this schema.

// Defining the custom 'speak' method on the userSchema
userSchema.methods.speak = function speak() {
    // Theory:
    // The 'this' keyword refers to the current instance of the document (a specific user).
    // We are creating a greeting string with the user's name, post, and department.
    const greet = `Hi! My name is ${this.name}. I work as a ${this.post} in ${this.dept} department.`;
    console.log(greet); // Output the greeting message to the console
    return greet; // Return the greeting message
}





// Theory:
// The last line registers the schema as a Mongoose model. 
// The 'user' model allows us to interact with the 'user' collection in MongoDB,
// using the schema we defined earlier. The model is used for creating, querying, 
// and updating user documents in the database.

// Export the 'user' model
export const user = mongoose.model('user', userSchema);
