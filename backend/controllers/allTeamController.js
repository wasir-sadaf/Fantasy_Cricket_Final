const teamModel = require("../models/teamModel");

// ------------------ RealTeams ------------------
const getAllRealTeams = (req, res) => {
    teamModel.getAllRealTeams((err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

const getRealTeamById = (req, res) => {
    const { id } = req.params;
    teamModel.getRealTeamById(id, (err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        if (results.length === 0) return res.status(404).json({ message: "Team not found" });
        res.json(results[0]);
    });
};

const createRealTeam = (req, res) => {
    const { name, city } = req.body;
    teamModel.createRealTeam(name, city, (err, result) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.status(201).json({ message: "Team created", team_id: result.insertId });
    });
};

// ------------------ Players ------------------
const getAllPlayers = (req, res) => {
    teamModel.getAllPlayers((err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

const getPlayerById = (req, res) => {
    const { id } = req.params;
    teamModel.getPlayerById(id, (err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        if (results.length === 0) return res.status(404).json({ message: "Player not found" });
        res.json(results[0]);
    });
};

const createPlayer = (req, res) => {
    const { name, role, real_team_id } = req.body;
    teamModel.createPlayer(name, role, real_team_id, (err, result) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.status(201).json({ message: "Player created", player_id: result.insertId });
    });
};

// ------------------ FantasyTeams ------------------
const getAllFantasyTeams = (req, res) => {
    teamModel.getAllFantasyTeams((err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

const getFantasyTeamById = (req, res) => {
    const { id } = req.params;
    teamModel.getFantasyTeamById(id, (err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        if (results.length === 0) return res.status(404).json({ message: "Fantasy team not found" });
        res.json(results[0]);
    });
};

const createFantasyTeam = (req, res) => {
    const { user_id, name, league_id } = req.body;
    teamModel.createFantasyTeam(user_id, name, league_id, (err, result) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.status(201).json({ message: "Fantasy team created", fantasy_team_id: result.insertId });
    });
};

// ------------------ FantasyTeamPlayers ------------------
const getFantasyTeamPlayers = (req, res) => {
    const { fantasy_team_id } = req.params;
    teamModel.getFantasyTeamPlayers(fantasy_team_id, (err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

const addFantasyTeamPlayer = (req, res) => {
    const { fantasy_team_id, player_id } = req.body;
    teamModel.addFantasyTeamPlayer(fantasy_team_id, player_id, (err, result) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.status(201).json({ message: "Player added", ftp_id: result.insertId });
    });
};

// ------------------ FantasyTransfers ------------------
const getFantasyTransfers = (req, res) => {
    teamModel.getFantasyTransfers((err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

const createFantasyTransfer = (req, res) => {
    const { fantasy_team_id, player_out_id, player_in_id, transfer_date } = req.body;
    teamModel.createFantasyTransfer(fantasy_team_id, player_out_id, player_in_id, transfer_date, (err, result) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.status(201).json({ message: "Transfer created", transfer_id: result.insertId });
    });
};

// ------------------ FantasyTeamHistory ------------------
const getFantasyTeamHistory = (req, res) => {
    const { fantasy_team_id } = req.params;
    teamModel.getFantasyTeamHistory(fantasy_team_id, (err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

// ------------------ FantasyCaptainHistory ------------------
const getFantasyCaptainHistory = (req, res) => {
    const { fantasy_team_id } = req.params;
    teamModel.getFantasyCaptainHistory(fantasy_team_id, (err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

// ------------------ FantasyBudget ------------------
const getFantasyBudget = (req, res) => {
    const { fantasy_team_id } = req.params;
    teamModel.getFantasyBudget(fantasy_team_id, (err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results[0] || {});
    });
};

const updateFantasyBudget = (req, res) => {
    const { fantasy_team_id } = req.params;
    const { budget } = req.body;
    teamModel.updateFantasyBudget(fantasy_team_id, budget, (err) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json({ message: "Budget updated" });
    });
};

module.exports = {
    getAllRealTeams,
    getRealTeamById,
    createRealTeam,
    getAllPlayers,
    getPlayerById,
    createPlayer,
    getAllFantasyTeams,
    getFantasyTeamById,
    createFantasyTeam,
    getFantasyTeamPlayers,
    addFantasyTeamPlayer,
    getFantasyTransfers,
    createFantasyTransfer,
    getFantasyTeamHistory,
    getFantasyCaptainHistory,
    getFantasyBudget,
    updateFantasyBudget
};
