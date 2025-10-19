const statsModel = require("../models/statsModel");

// ------------------ PlayerStats ------------------
const getAllPlayerStats = (req, res) => {
    statsModel.getAllPlayerStats((err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

const getPlayerStatsById = (req, res) => {
    const { id } = req.params;
    statsModel.getPlayerStatsById(id, (err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        if (results.length === 0) return res.status(404).json({ message: "Stats not found" });
        res.json(results[0]);
    });
};

// ------------------ PlayerBattingStats ------------------
const getAllPlayerBattingStats = (req, res) => {
    statsModel.getAllPlayerBattingStats((err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

// ------------------ PlayerBowlingStats ------------------
const getAllPlayerBowlingStats = (req, res) => {
    statsModel.getAllPlayerBowlingStats((err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

// ------------------ PlayerFieldingStats ------------------
const getAllPlayerFieldingStats = (req, res) => {
    statsModel.getAllPlayerFieldingStats((err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

// ------------------ PlayerSeasonStats ------------------
const getAllPlayerSeasonStats = (req, res) => {
    statsModel.getAllPlayerSeasonStats((err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

// ------------------ PlayerRankings ------------------
const getAllPlayerRankings = (req, res) => {
    statsModel.getAllPlayerRankings((err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

// ------------------ PlayerInjuries ------------------
const getAllPlayerInjuries = (req, res) => {
    statsModel.getAllPlayerInjuries((err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

// ------------------ PlayerAvailability ------------------
const getAllPlayerAvailability = (req, res) => {
    statsModel.getAllPlayerAvailability((err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

module.exports = {
    getAllPlayerStats,
    getPlayerStatsById,
    getAllPlayerBattingStats,
    getAllPlayerBowlingStats,
    getAllPlayerFieldingStats,
    getAllPlayerSeasonStats,
    getAllPlayerRankings,
    getAllPlayerInjuries,
    getAllPlayerAvailability
};
