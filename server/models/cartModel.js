const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/connection");
const { User } = require("./userModel");
const { Book } = require("./bookModel");

class Cart extends Model {}

Cart.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        bookId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        quantity: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 1,
        },
    },
    {
        sequelize,
        modelName: "Cart",
        tableName: "carts",
        timestamps: true,
    }
);


User.hasMany(Cart, {foreignKey: "userId"});
Cart.belongsTo(User, {foreignKey: "userId"});

Book.hasMany(Cart, {foreignKey: "bookId"});
Cart.belongsTo(Book, {foreignKey: "bookId"});

module.exports = { Cart };