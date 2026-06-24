import { DataTypes } from "sequelize";
import sequelize from "./db/database.js";
 

// Step 1: Define models
const Author = sequelize.define('Author', {
  name: DataTypes.STRING,
});

const Book = sequelize.define('Book', {
  title: DataTypes.STRING,
});

// Step 2: Define associations
// 👉 TODO: COMPLETE THIS PART  
Author.hasMany(Book);
Book.belongsTo(Author);
 

async function run() {
  await sequelize.sync({ force: true });

  const author = await Author.create({ name: 'Chim Samnang' });

  // Create a book from the author instance
// 👉 TODO: COMPLETE THIS PART  
await author.createBook({title: 'the great isean'});
  // Get all books written by this author
// 👉 TODO: COMPLETE THIS PART  
const allBook = await author.getBooks();
allBook.forEach(element => {
  console.log(element.title);
});
  // Create another book separately
// 👉 TODO: COMPLETE THIS PART  
const book2 = await Book.create({title: 'The greatest isean'});
// Link the second book to the same author
// 👉 TODO: COMPLETE THIS PART  
// book2.belongsTo(author);
await author.addBook(book2);

  // Display all books again
// 👉 TODO: COMPLETE THIS PART  
const allBookAgain = await Book.findAll();
console.log("=== all book again ===")
allBookAgain.forEach(element => {
  console.log(element.title)
});
  // Fetch all authors and for each author dispaly  their books
  const authorsWithBooks = await Author.findAll({
   include: Book
  });

  // 👉 TODO: COMPLETE THIS PART  
  authorsWithBooks.forEach(e => {
    // console.log(e.name + e.title)
    // console.log(Object.keys(e.dataValues));
    console.log(e.name);
    e.Books.forEach(b => {console.log(b.title)});
  })

  await sequelize.close(); // not strictly required, but it's good practice for short-lived scripts
}
run();
