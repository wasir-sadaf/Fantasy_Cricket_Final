const db = require("../config/db.js");

const authModel = {
    createUser: (name, email, password, cb) => 
        db.query(
            "INSERT INTO Users (name, email, password) VALUES (?, ?, ?)", 
            [name, email, password], 
            cb
        ),

    getUserByEmail: (email, cb) => 
        db.query(
            "SELECT * FROM Users WHERE email = ?", 
            [email], 
            cb
        )
};

module.exports = authModel;
