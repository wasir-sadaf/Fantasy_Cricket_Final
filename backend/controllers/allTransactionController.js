const transactionModel = require("../models/transactionModel");

// ------------------ Wallets ------------------
const getAllWallets = (req, res) => {
    transactionModel.getAllWallets((err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

const getWalletById = (req, res) => {
    const { id } = req.params;
    transactionModel.getWalletById(id, (err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        if (results.length === 0) return res.status(404).json({ message: "Wallet not found" });
        res.json(results[0]);
    });
};

const createWallet = (req, res) => {
    const { user_id, balance } = req.body;
    transactionModel.createWallet(user_id, balance, (err, result) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.status(201).json({ message: "Wallet created", wallet_id: result.insertId });
    });
};

// ------------------ Transactions ------------------
const getAllTransactions = (req, res) => {
    transactionModel.getAllTransactions((err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

const getTransactionById = (req, res) => {
    const { id } = req.params;
    transactionModel.getTransactionById(id, (err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        if (results.length === 0) return res.status(404).json({ message: "Transaction not found" });
        res.json(results[0]);
    });
};

const createTransaction = (req, res) => {
    const { wallet_id, type, amount, description } = req.body;
    transactionModel.createTransaction(wallet_id, type, amount, description, (err, result) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.status(201).json({ message: "Transaction created", transaction_id: result.insertId });
    });
};

// ------------------ Deposits ------------------
const getAllDeposits = (req, res) => {
    transactionModel.getAllDeposits((err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

const createDeposit = (req, res) => {
    const { wallet_id, amount, method } = req.body;
    transactionModel.createDeposit(wallet_id, amount, method, (err, result) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.status(201).json({ message: "Deposit created", deposit_id: result.insertId });
    });
};

// ------------------ Withdrawals ------------------
const getAllWithdrawals = (req, res) => {
    transactionModel.getAllWithdrawals((err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

const createWithdrawal = (req, res) => {
    const { wallet_id, amount, method } = req.body;
    transactionModel.createWithdrawal(wallet_id, amount, method, (err, result) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.status(201).json({ message: "Withdrawal created", withdrawal_id: result.insertId });
    });
};

module.exports = {
    getAllWallets,
    getWalletById,
    createWallet,
    getAllTransactions,
    getTransactionById,
    createTransaction,
    getAllDeposits,
    createDeposit,
    getAllWithdrawals,
    createWithdrawal
};
