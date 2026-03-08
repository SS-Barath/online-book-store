const express = require("express");
const app = express();

const sequelize = require("./config/connection");
const authRoutes = require("./routes/authRoutes");
const bookRoutes = require("./routes/bookRoutes");
const cartRoutes = require("./routes/cartRoutes");

require("dotenv").config();

app.use(express.json());

app.use("/api/auth",authRoutes);
app.use("/api/books",bookRoutes);
app.use("/api/cart", cartRoutes);
console.log("Cart routes loaded");

app.get("/",(req,res) => {
    res.send("Backend API Running!");
});

const PORT = process.env.PORT || 4000;

sequelize.authenticate()
    .then(async() => {
        console.log("Database connected using Sequelize");

        await sequelize.sync({});
        console.log("Tables synced");
    
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("Unable to connect to database: ", error);
    });