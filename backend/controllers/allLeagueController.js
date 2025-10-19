const leagueModel = require("../models/leagueModel");

// ------------------ Leagues ------------------
const getAllLeagues = (req, res) => {
    leagueModel.getAllLeagues((err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

const getLeagueById = (req, res) => {
    const { id } = req.params;
    leagueModel.getLeagueById(id, (err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        if (results.length === 0) return res.status(404).json({ message: "League not found" });
        res.json(results[0]);
    });
};

const createLeague = (req, res) => {
    const { name, type, start_date, end_date } = req.body;
    leagueModel.createLeague(name, type, start_date, end_date, (err, result) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.status(201).json({ message: "League created", league_id: result.insertId });
    });
};

const updateLeague = (req, res) => {
    const { id } = req.params;
    const { name, type, start_date, end_date } = req.body;
    leagueModel.updateLeague(id, name, type, start_date, end_date, (err) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json({ message: "League updated successfully" });
    });
};

const deleteLeague = (req, res) => {
    const { id } = req.params;
    leagueModel.deleteLeague(id, (err) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json({ message: "League deleted successfully" });
    });
};

// ------------------ Leagues with members ------------------
const getAllLeaguesWithMembers = (req, res) => {
    leagueModel.getAllLeaguesWithMembers((err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

// ------------------ FantasyPrivateLeagues ------------------
const getAllFantasyPrivateLeagues = (req, res) => {
    leagueModel.getAllFantasyPrivateLeagues((err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

const getFantasyPrivateLeagueById = (req, res) => {
    const { id } = req.params;
    leagueModel.getFantasyPrivateLeagueById(id, (err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        if (results.length === 0) return res.status(404).json({ message: "Fantasy league not found" });
        res.json(results[0]);
    });
};

const createFantasyPrivateLeague = (req, res) => {
    const { league_id, name, password, entry_fee } = req.body;
    leagueModel.createFantasyPrivateLeague(league_id, name, password, entry_fee, (err, result) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.status(201).json({ message: "Fantasy league created", fpl_id: result.insertId });
    });
};

// ------------------ FantasyPrivateLeagueMembers ------------------
const getMembers = (req, res) => {
    const { fpl_id } = req.params;
    leagueModel.getMembers(fpl_id, (err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

const addMember = (req, res) => {
    const { fpl_id, user_id } = req.body;
    leagueModel.addMember(fpl_id, user_id, (err, result) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.status(201).json({ message: "Member added", member_id: result.insertId });
    });
};

// ------------------ EntryFees ------------------
const getEntryFees = (req, res) => {
    leagueModel.getEntryFees((err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

const createEntryFee = (req, res) => {
    const { fpl_id, amount } = req.body;
    leagueModel.createEntryFee(fpl_id, amount, (err, result) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.status(201).json({ message: "Entry fee created", fee_id: result.insertId });
    });
};

// ------------------ Prizes ------------------
const getPrizes = (req, res) => {
    leagueModel.getPrizes((err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

const createPrize = (req, res) => {
    const { fpl_id, position, amount } = req.body;
    leagueModel.createPrize(fpl_id, position, amount, (err, result) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.status(201).json({ message: "Prize created", prize_id: result.insertId });
    });
};

// ------------------ Sponsorships ------------------
const getSponsorships = (req, res) => {
    leagueModel.getSponsorships((err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

const createSponsorship = (req, res) => {
    const { league_id, sponsor_name, amount } = req.body;
    leagueModel.createSponsorship(league_id, sponsor_name, amount, (err, result) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.status(201).json({ message: "Sponsorship created", sponsorship_id: result.insertId });
    });
};

// ------------------ Ads ------------------
const getAds = (req, res) => {
    leagueModel.getAds((err, results) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.json(results);
    });
};

const createAd = (req, res) => {
    const { league_id, ad_text, image_url } = req.body;
    leagueModel.createAd(league_id, ad_text, image_url, (err, result) => {
        if (err) return res.status(500).json({ error: "Database error" });
        res.status(201).json({ message: "Ad created", ad_id: result.insertId });
    });
};

module.exports = {
    getAllLeagues,
    getLeagueById,
    createLeague,
    updateLeague,
    deleteLeague,
    getAllLeaguesWithMembers,
    getAllFantasyPrivateLeagues,
    getFantasyPrivateLeagueById,
    createFantasyPrivateLeague,
    getMembers,
    addMember,
    getEntryFees,
    createEntryFee,
    getPrizes,
    createPrize,
    getSponsorships,
    createSponsorship,
    getAds,
    createAd
};
