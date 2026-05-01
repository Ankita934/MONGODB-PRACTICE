const mongoose = require('mongoose');

main()
.then(() => {
    console.log('connection successful!');
})
.catch((err) => console.log(err));
async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');
}

 const userSchema = new mongoose.Schema({
    name: String,
    age: Number,
    email: String
 });

 const User = mongoose.model('User', userSchema);
 const Student = mongoose.model('Student', userSchema);

// Create a new user
const newUser = new User({
    name: 'John Doe',
    age: 30,
    email: 'john.doe@example.com'
 });

 newUser.save()
 .then(() => {
    console.log('User saved successfully!');
 })
 .catch((err) => {
    console.error('Error saving user:', err);
 });

//  insert many users

User.insertMany([
    { name: 'Alice', age: 25, email: 'alice@example.com' },
    { name: 'Bob', age: 30, email: 'bob@example.com' }
])
.then(() => {
    console.log('Users inserted successfully!');
})
.catch((err) => {
    console.error('Error inserting users:', err);
});

// mongoose uses operation buffering: mongoose lets you start your models immediately, without waiting for mongoose to establish a connection to MongoDB.

// Model.find() returns a query object(thennable)

// mongoose queries are not promises, but they do have a .then() function, so they are thenable. If you need a true promise, you can execute the query with the exec() function. For example: User.find().exec().then(...).catch(...);

// Find all users
User.find()
.then((users) => {
    console.log('Users found:', users);
})
.catch((err) => {
    console.error('Error finding users:', err);
});

// next topic schema validation

// const bookSchema = new mongoose.Schema({
//     title: {
//         type: String,
//         required: true
//     },
//     author: {
//         type: String,
//         required: true
//     },
//     price : {
//         type: Number,
//         min: 0
//     }
// });

// const Book = mongoose.model('Book', bookSchema);

// // Create a new book
// const newBook = new Book({
//     title: 'The Great Gatsby',
//     author: 'F. Scott Fitzgerald',
//     price: 12.99
// });
// newBook.save()
// .then(() => {
//     console.log('Book saved successfully!');
// })
// .catch((err) => {
//     console.error('Error saving book:', err);
// });
