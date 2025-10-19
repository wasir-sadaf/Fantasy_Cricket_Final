const userModel = require("../models/userModel");

// ------------------ Users ------------------
const getAllUsers = (req, res) => {
    userModel.getAllUsers((err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

const getUserById = (req, res) => {
    const { id } = req.params;
    userModel.getUserById(id, (err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        if (results.length === 0) return res.status(404).json({ message: "User not found" });
        res.json(results[0]);
    });
};

const createUser = (req, res) => {
    const { name, email, role } = req.body;
    if (!name || !email) return res.status(400).json({ message: "Name and email are required" });

    userModel.createUser(name, email, role, (err, result) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.status(201).json({ message: "User created successfully", user_id: result.insertId });
    });
};

const updateUser = (req, res) => {
    const { id } = req.params;
    const { name, email, role } = req.body;

    userModel.updateUser(id, name, email, role, (err) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json({ message: "User updated successfully" });
    });
};

const deleteUser = (req, res) => {
    const { id } = req.params;

    userModel.deleteUser(id, (err) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json({ message: "User deleted successfully" });
    });
};

// ------------------ UserProfiles ------------------
const createProfile = (req, res) => {
    const { user_id, bio, avatar_url, country } = req.body;
    if (!user_id) return res.status(400).json({ message: "user_id is required" });

    userModel.upsertProfile(user_id, bio, avatar_url, country, (err, result) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.status(result.affectedRows > 0 ? 200 : 201).json({ message: result.affectedRows > 0 ? "Profile updated successfully" : "Profile created successfully" });
    });
};

const getProfile = (req, res) => {
    const { id } = req.params;
    userModel.getProfile(id, (err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        if (results.length === 0) return res.status(404).json({ message: "Profile not found" });
        res.json(results[0]);
    });
};

const updateProfile = (req, res) => {
    const { id } = req.params;
    const { bio, avatar_url, country } = req.body;

    userModel.upsertProfile(id, bio, avatar_url, country, (err) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json({ message: "Profile updated successfully" });
    });
};

// ------------------ UserSessions ------------------
const getSessions = (req, res) => {
    const { id } = req.params;
    userModel.getSessions(id, (err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

const createSession = (req, res) => {
    const { user_id, session_token, expires_at } = req.body;
    if (!user_id || !session_token) return res.status(400).json({ message: "user_id and session_token required" });

    userModel.createSession(user_id, session_token, expires_at, (err, result) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.status(201).json({ message: "Session created", session_id: result.insertId });
    });
};

// ------------------ UserFriends ------------------
const getFriends = (req, res) => {
    const { id } = req.params;
    userModel.getFriends(id, (err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

const addFriend = (req, res) => {
    const { user_id, friend_id } = req.body;
    userModel.addFriend(user_id, friend_id, (err) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json({ message: "Friend request sent" });
    });
};

// ------------------ UserAchievements ------------------
const getAchievements = (req, res) => {
    const { id } = req.params;
    userModel.getAchievements(id, (err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

const addAchievement = (req, res) => {
    const { user_id, title, description } = req.body;
    userModel.addAchievement(user_id, title, description, (err, result) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.status(201).json({ message: "Achievement added", achievement_id: result.insertId });
    });
};

// ------------------ UserDevices ------------------
const getDevices = (req, res) => {
    const { id } = req.params;
    userModel.getDevices(id, (err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

const addDevice = (req, res) => {
    const { user_id, device_name, device_type } = req.body;
    userModel.addDevice(user_id, device_name, device_type, (err, result) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.status(201).json({ message: "Device added", device_id: result.insertId });
    });
};

// ------------------ UserNotifications ------------------
const getNotifications = (req, res) => {
    const { id } = req.params;
    userModel.getNotifications(id, (err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

const addNotification = (req, res) => {
    const { user_id, message } = req.body;
    userModel.addNotification(user_id, message, (err, result) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.status(201).json({ message: "Notification added", notification_id: result.insertId });
    });
};

const markNotificationRead = (req, res) => {
    const { id } = req.params;
    userModel.markNotificationRead(id, (err) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json({ message: "Notification marked as read" });
    });
};

// ------------------ UserSettings ------------------
const getSettings = (req, res) => {
    const { id } = req.params;
    userModel.getSettings(id, (err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

const addSetting = (req, res) => {
    const { user_id, preference, value } = req.body;
    userModel.addSetting(user_id, preference, value, (err, result) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.status(201).json({ message: "Setting added", setting_id: result.insertId });
    });
};

const updateSetting = (req, res) => {
    const { id } = req.params;
    const { preference, value } = req.body;
    userModel.updateSetting(id, preference, value, (err) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json({ message: "Setting updated" });
    });
};

// ------------------ UserReports ------------------
const getReports = (req, res) => {
    const { id } = req.params;
    userModel.getReports(id, (err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

const addReport = (req, res) => {
    const { user_id, reported_by, reason } = req.body;
    userModel.addReport(user_id, reported_by, reason, (err, result) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.status(201).json({ message: "Report added", report_id: result.insertId });
    });
};

// ------------------ UserSuspensions ------------------
const getSuspensions = (req, res) => {
    const { id } = req.params;
    userModel.getSuspensions(id, (err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

const addSuspension = (req, res) => {
    const { user_id, reason, suspended_at, suspended_until } = req.body;
    userModel.addSuspension(user_id, reason, suspended_at, suspended_until, (err, result) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.status(201).json({ message: "Suspension added", suspension_id: result.insertId });
    });
};

module.exports = {
    getAllUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser,
    createProfile,
    getProfile,
    updateProfile,
    getSessions,
    createSession,
    getFriends,
    addFriend,
    getAchievements,
    addAchievement,
    getDevices,
    addDevice,
    getNotifications,
    addNotification,
    markNotificationRead,
    getSettings,
    addSetting,
    updateSetting,
    getReports,
    addReport,
    getSuspensions,
    addSuspension
};
