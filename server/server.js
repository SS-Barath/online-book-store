const express = require("express");
const app = express();
require("dotenv").config();

require("./config/db");

app.use(express.json());

app.get("/",(req,res) => {
    res.send("Backend API Running!");
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});