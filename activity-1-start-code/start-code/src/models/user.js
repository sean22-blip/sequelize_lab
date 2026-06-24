import sequelize from '../db/database.js'
import { DataTypes } from 'sequelize';
// TODO - Create the model User  (attributes name and age)
export const Author = sequelize.define('Author', {
    name: {
        type: DataTypes.STRING
    },
    birthYear: {
        type: DataTypes.INTEGER
    }
}
)
export const Book = sequelize.define('Book', {
    title: {
        type: DataTypes.STRING
    },
    publicationYear: {
        type: DataTypes.INTEGER
    },
    pages: {
        type: DataTypes.INTEGER
    }
}
)

// TODO - Export the model User


