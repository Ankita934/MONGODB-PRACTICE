

const mongoose = require('mongoose');

main()
.then(() => {
    console.log('connection successful!');
})
.catch((err) => console.log(err));
async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/kindle');
}


const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    author: {
        type: String,
        required: true
    },
    price : {
        type: Number,
        min: [1, 'Price must be at least 1']
    },
    category : {
        type: String,
        enum: ['Fiction', 'Non-Fiction']
    },
    genre : [String]
});

const Book = mongoose.model('Book', bookSchema);

// Create a new book
const newBook = new Book({
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    price: 25.59,
    category: 'Fiction',
    genre: ['Adventure', 'Classic']
});
newBook.save()
.then((res) => {
    console.log(res);
})
.catch((err) => {
    console.error('Error saving book:', err);
});

Book.findByIdAndUpdate(
    "69f4d894b1f189091e228938", 
    { price: 19.99 }, 
    { new: true, runValidators: true } // Options are key here!
)
.then((res) => {
    console.log("Updated Document:", res);
})
.catch((err) => {
    console.error('Error updating book:', err);
});