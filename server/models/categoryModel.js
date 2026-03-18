const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/connection");
const { Book } = require("./bookModel");

class Category extends Model {}

Category.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
    },
    {
        sequelize,
        modelName: "Category",
        tableName: "categories",
        timestamps: true,
    }
);

module.exports = { Category };

Book.belongsTo(Category, {foreignKey: "categoryId"});
Category.hasMany(Book, {foreignKey: "categoryId"});