const matchModel = require("../models/matchModel");

// ------------------ Matches ------------------
const getAllMatches = (req, res) => {
    matchModel.getAllMatches((err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

const getMatchById = (req, res) => {
    const { id } = req.params;
    matchModel.getMatchById(id, (err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        if (results.length === 0) return res.status(404).json({ message: "Match not found" });
        res.json(results[0]);
    });
};

const createMatch = (req, res) => {
    const { fixture_id, venue_id, match_date, match_time } = req.body;
    matchModel.createMatch(fixture_id, venue_id, match_date, match_time, (err, result) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.status(201).json({ message: "Match created", match_id: result.insertId });
    });
};

const updateMatch = (req, res) => {
    const { id } = req.params;
    const { fixture_id, venue_id, match_date, match_time } = req.body;
    matchModel.updateMatch(id, fixture_id, venue_id, match_date, match_time, (err) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json({ message: "Match updated successfully" });
    });
};

const deleteMatch = (req, res) => {
    const { id } = req.params;
    matchModel.deleteMatch(id, (err) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json({ message: "Match deleted successfully" });
    });
};

// ------------------ Fixtures ------------------
const getAllFixtures = (req, res) => {
    matchModel.getAllFixtures((err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

const getFixtureById = (req, res) => {
    const { id } = req.params;
    matchModel.getFixtureById(id, (err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        if (results.length === 0) return res.status(404).json({ message: "Fixture not found" });
        res.json(results[0]);
    });
};

const createFixture = (req, res) => {
    const { home_team_id, away_team_id, week_id } = req.body;
    matchModel.createFixture(home_team_id, away_team_id, week_id, (err, result) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.status(201).json({ message: "Fixture created", fixture_id: result.insertId });
    });
};

// ------------------ Venues ------------------
const getAllVenues = (req, res) => {
    matchModel.getAllVenues((err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

const createVenue = (req, res) => {
    const { name, location, capacity } = req.body;
    matchModel.createVenue(name, location, capacity, (err, result) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.status(201).json({ message: "Venue created", venue_id: result.insertId });
    });
};

// ------------------ MatchOfficials ------------------
const getAllMatchOfficials = (req, res) => {
    matchModel.getAllMatchOfficials((err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

const createMatchOfficial = (req, res) => {
    const { name, role } = req.body;
    matchModel.createMatchOfficial(name, role, (err, result) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.status(201).json({ message: "Match official created", official_id: result.insertId });
    });
};

// ------------------ MatchOfficialsAssignment ------------------
const getAllAssignments = (req, res) => {
    matchModel.getAllAssignments((err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

const assignOfficial = (req, res) => {
    const { match_id, official_id } = req.body;
    matchModel.assignOfficial(match_id, official_id, (err, result) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.status(201).json({ message: "Official assigned", assignment_id: result.insertId });
    });
};

module.exports = {
    getAllMatches,
    getMatchById,
    createMatch,
    updateMatch,
    deleteMatch,
    getAllFixtures,
    getFixtureById,
    createFixture,
    getAllVenues,
    createVenue,
    getAllMatchOfficials,
    createMatchOfficial,
    getAllAssignments,
    assignOfficial
};
