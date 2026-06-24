import sequelize from "./db/database.js";
import { Author, Book } from "./models/user.js"; // 👈 this line is critical
Author.hasMany(Book);
Book.belongsTo(Author);
try {
  sequelize.authenticate();
  console.log('connection has been established!');
  // TODO - Call sequelize.sync()

  await sequelize.sync();//sync is saying that create table if not exists
  // await Author.bulkCreate([{
  //   name: 'Ronan the best', birthYear: 1990
  // },
  // {
  //   name: 'Kim Ang', birthYear: 1995
  // },
  // { name: 'Hok Time', birthYear: 2015 }
  // ])
  // const newBook = await Book.bulkCreate([
  //   {title:"1st book", pulicationYear: 1000, pages: 10 },
  //   {title:"2st book", pulicationYear: 1000, pages: 10 }
  // ])
  // TODO -  Print the result of the sync on console

  const Ronan = Author.create({ name: 'Ronan is the best', birthYear: 1990 });
  await Ronan.createBook({ title: "The best Teacher1", publicationYear: 2020, pages: 10 });
  await Ronan.createBook({ title: "Master in sequelizer1", publicationYear: 2021, pages: 20 });

  const KimgAng = Author.create({ name: 'Kim Ang', birthYear: 1995 });
  await KimgAng.createBook({ title: "The best Teacher2", publicationYear: 2020, pages: 10 });
  await KimgAng.createBook({ title: "Master in sequelizer2", publicationYear: 2021, pages: 20 });

  const HokTime = Author.create({ name: 'Hok Time', birthYear: 2015 });
  await HokTime.createBook({ title: "The best Teacher3", publicationYear: 2020, pages: 10 });
  await HokTime.createBook({ title: "Master in sequelizer3", publicationYear: 2021, pages: 20 });
  const getAllAuthor = await Author.findAll({ raw: true });
  console.log(getAllAuthor);
  sequelize.close();
} catch (error) {
  console.error("Unable to connect to the database:", error);
}
