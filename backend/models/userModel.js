const db = require("../config/db.js");

const userModel = {
    // ------------------ Users ------------------
    getAllUsers: (cb) => db.query("SELECT * FROM Users", cb),

    getUserById: (id, cb) => db.query("SELECT * FROM Users WHERE user_id = ?", [id], cb),

    createUser: (name, email, role, cb) =>
        db.query("INSERT INTO Users (name, email, role) VALUES (?, ?, ?)", [name, email, role || 'user'], cb),

    updateUser: (id, name, email, role, cb) =>
        db.query("UPDATE Users SET name=?, email=?, role=? WHERE user_id=?", [name, email, role, id], cb),

    deleteUser: (id, cb) =>
        db.query("DELETE FROM Users WHERE user_id=?", [id], cb),

    // ------------------ UserProfiles ------------------
    getProfile: (id, cb) => {
        const sql = `
            SELECT up.*, u.name, u.email, u.role
            FROM UserProfiles up
            JOIN Users u ON up.user_id = u.user_id
            WHERE up.user_id = ?`;
        db.query(sql, [id], cb);
    },

    upsertProfile: (user_id, bio, avatar_url, country, cb) => {
        const checkSql = "SELECT * FROM UserProfiles WHERE user_id=?";
        db.query(checkSql, [user_id], (err, results) => {
            if (err) return cb(err);
            if (results.length > 0) {
                const updateSql = "UPDATE UserProfiles SET bio=?, avatar_url=?, country=? WHERE user_id=?";
                db.query(updateSql, [bio, avatar_url, country, user_id], cb);
            } else {
                const insertSql = "INSERT INTO UserProfiles (user_id, bio, avatar_url, country) VALUES (?, ?, ?, ?)";
                db.query(insertSql, [user_id, bio, avatar_url, country], cb);
            }
        });
    },

    // ------------------ UserSessions ------------------
    getSessions: (id, cb) =>
        db.query("SELECT * FROM UserSessions WHERE user_id=?", [id], cb),

    createSession: (user_id, session_token, expires_at, cb) =>
        db.query("INSERT INTO UserSessions (user_id, session_token, expires_at) VALUES (?, ?, ?)", [user_id, session_token, expires_at || null], cb),

    // ------------------ UserFriends ------------------
    getFriends: (id, cb) => {
        const sql = `SELECT uf.friend_id, u.name, u.email, uf.status 
                     FROM UserFriends uf 
                     JOIN Users u ON uf.friend_id = u.user_id 
                     WHERE uf.user_id=?`;
        db.query(sql, [id], cb);
    },

    addFriend: (user_id, friend_id, cb) =>
        db.query("INSERT INTO UserFriends (user_id, friend_id) VALUES (?, ?)", [user_id, friend_id], cb),

    // ------------------ UserAchievements ------------------
    getAchievements: (id, cb) => {
        const sql = `SELECT ua.*, u.name AS user_name 
                     FROM UserAchievements ua 
                     JOIN Users u ON ua.user_id = u.user_id 
                     WHERE ua.user_id=?`;
        db.query(sql, [id], cb);
    },

    addAchievement: (user_id, title, description, cb) =>
        db.query("INSERT INTO UserAchievements (user_id, title, description) VALUES (?, ?, ?)", [user_id, title, description], cb),

    // ------------------ UserDevices ------------------
    getDevices: (id, cb) =>
        db.query("SELECT * FROM UserDevices WHERE user_id=?", [id], cb),

    addDevice: (user_id, device_name, device_type, cb) =>
        db.query("INSERT INTO UserDevices (user_id, device_name, device_type) VALUES (?, ?, ?)", [user_id, device_name, device_type || null], cb),

    // ------------------ UserNotifications ------------------
    getNotifications: (id, cb) =>
        db.query("SELECT * FROM UserNotifications WHERE user_id=?", [id], cb),

    addNotification: (user_id, message, cb) =>
        db.query("INSERT INTO UserNotifications (user_id, message) VALUES (?, ?)", [user_id, message], cb),

    markNotificationRead: (id, cb) =>
        db.query("UPDATE UserNotifications SET read_status=1 WHERE notification_id=?", [id], cb),

    // ------------------ UserSettings ------------------
    getSettings: (id, cb) =>
        db.query("SELECT * FROM UserSettings WHERE user_id=?", [id], cb),

    addSetting: (user_id, preference, value, cb) =>
        db.query("INSERT INTO UserSettings (user_id, preference, value) VALUES (?, ?, ?)", [user_id, preference, value], cb),

    updateSetting: (id, preference, value, cb) =>
        db.query("UPDATE UserSettings SET value=? WHERE user_id=? AND preference=?", [value, id, preference], cb),

    // ------------------ UserReports ------------------
    getReports: (id, cb) =>
        db.query("SELECT * FROM UserReports WHERE user_id=? OR reported_by=?", [id, id], cb),

    addReport: (user_id, reported_by, reason, cb) =>
        db.query("INSERT INTO UserReports (user_id, reported_by, reason) VALUES (?, ?, ?)", [user_id, reported_by, reason], cb),

    // ------------------ UserSuspensions ------------------
    getSuspensions: (id, cb) =>
        db.query("SELECT * FROM UserSuspensions WHERE user_id=?", [id], cb),

    addSuspension: (user_id, reason, suspended_at, suspended_until, cb) =>
        db.query("INSERT INTO UserSuspensions (user_id, reason, suspended_at, suspended_until) VALUES (?, ?, ?, ?)",
            [user_id, reason, suspended_at || new Date(), suspended_until || null], cb)
};

module.exports = userModel;
