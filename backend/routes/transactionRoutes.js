const express = require("express");
const router = express.Router();

const {
    addTransaction,
    getTransactions,
    updateTransaction,
    deleteTransaction
} = require("../controllers/transactionController");
const protect = require("../middleware/authMiddleware");


// Add Transaction API
router.post("/", protect, addTransaction);
// Get All Transactions API
router.get("/", protect, getTransactions);
// Update Transaction API
router.put("/:id", protect, updateTransaction);
// Delete Transaction API
router.delete("/:id", protect, deleteTransaction);
module.exports = router;