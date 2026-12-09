const Transaction = require("../models/Transaction");

// Add Transaction
const addTransaction = async (req, res) => {
    try {
        const { title, amount, type, category, date, description } = req.body;

        // Check required fields
        if (!title || amount === undefined || !type || !category) {
            return res.status(400).json({
                message: "Please fill all required fields"
            });
        }

        // Validate transaction type
        if (!["income", "expense"].includes(type)) {
            return res.status(400).json({
                message: "Type must be income or expense"
            });
        }

        // Create transaction
        const transaction = await Transaction.create({
            user: req.user._id,
            title,
            amount,
            type,
            category,
            date,
            description
        });

        res.status(201).json({
            message: "Transaction added successfully",
            transaction
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to add transaction"
        });
    }
};
// Get All Transactions
const getTransactions = async (req, res) => {
    try {
        // Find transactions of logged-in user
        const transactions = await Transaction.find({
            user: req.user._id
        }).sort({ date: -1 });

        res.status(200).json({
            message: "Transactions fetched successfully",
            count: transactions.length,
            transactions
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch transactions"
        });
    }
};
// Update Transaction
const updateTransaction = async (req, res) => {
    try {
        const { title, amount, type, category, date, description } = req.body;

        // Find and update only the logged-in user's transaction
        const transaction = await Transaction.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user._id
            },
            {
                $set: { title, amount, type, category, date, description }
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!transaction) {
            return res.status(404).json({
                message: "Transaction not found"
            });
        }

        res.status(200).json({
            message: "Transaction updated successfully",
            transaction
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to update transaction"
        });
    }
};
const deleteTransaction = async (req, res) => {
    try {
        const transaction = await Transaction.findOneAndDelete({
            _id: req.params.id,
            user: req.user._id
        });

        if (!transaction) {
            return res.status(404).json({
                message: "Transaction not found"
            });
        }

        res.status(200).json({
            message: "Transaction deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to delete transaction"
        });
    }
};


// Get Dashboard Summary
const getSummary = async (req, res) => {
    try {
        // Get transactions of the logged-in user
        const transactions = await Transaction.find({
            user: req.user._id
        });

        let totalIncome = 0;
        let totalExpenses = 0;
        const categoryExpenses = {};

        // Calculate totals
        transactions.forEach((transaction) => {

            if (transaction.type === "income") {
                totalIncome += transaction.amount;
            } 
            else if (transaction.type === "expense") {
                totalExpenses += transaction.amount;

                // Calculate category-wise expenses
                if (!categoryExpenses[transaction.category]) {
                    categoryExpenses[transaction.category] = 0;
                }

                categoryExpenses[transaction.category] += transaction.amount;
            }
        });

        const balance = totalIncome - totalExpenses;

        res.status(200).json({
            message: "Dashboard summary fetched successfully",
            totalIncome,
            totalExpenses,
            balance,
            categoryExpenses
        });

    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch dashboard summary"
        });
    }
};

// Export all functions
module.exports = {
    addTransaction,
    getTransactions,
    updateTransaction,
    deleteTransaction,
    getSummary
};
