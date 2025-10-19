const db = require("../config/db.js");

const transactionModel = {
    // ------------------ Wallets ------------------
    getAllWallets: (cb) => db.query("SELECT * FROM Wallets", cb),
    getWalletById: (id, cb) => db.query("SELECT * FROM Wallets WHERE wallet_id=?", [id], cb),
    createWallet: (user_id, balance, cb) =>
        db.query("INSERT INTO Wallets (user_id, balance) VALUES (?, ?)", [user_id, balance], cb),

    // ------------------ Transactions ------------------
    getAllTransactions: (cb) => db.query("SELECT * FROM Transactions", cb),
    getTransactionById: (id, cb) => db.query("SELECT * FROM Transactions WHERE transaction_id=?", [id], cb),
    createTransaction: (wallet_id, type, amount, description, cb) =>
        db.query(
            "INSERT INTO Transactions (wallet_id, type, amount, description) VALUES (?, ?, ?, ?)",
            [wallet_id, type, amount, description],
            cb
        ),

    // ------------------ Deposits ------------------
    getAllDeposits: (cb) => db.query("SELECT * FROM Deposits", cb),
    createDeposit: (wallet_id, amount, method, cb) =>
        db.query("INSERT INTO Deposits (wallet_id, amount, method) VALUES (?, ?, ?)", [wallet_id, amount, method], cb),

    // ------------------ Withdrawals ------------------
    getAllWithdrawals: (cb) => db.query("SELECT * FROM Withdrawals", cb),
    createWithdrawal: (wallet_id, amount, method, cb) =>
        db.query("INSERT INTO Withdrawals (wallet_id, amount, method) VALUES (?, ?, ?)", [wallet_id, amount, method], cb),
};

module.exports = transactionModel;
