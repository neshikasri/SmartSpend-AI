
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
const authRoutes = require("./routes/authRoutes");
const express = require("express");
const cors = require("cors");
const transactionRoutes = require("./routes/transactionRoutes");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/transactions", transactionRoutes);
app.get("/", (req, res) => {
    res.send("Welcome to SmartSpend AI Backend!");
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();
