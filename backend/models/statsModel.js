const db = require("../config/db.js");

const statsModel = {
    // ------------------ PlayerStats ------------------
    getAllPlayerStats: (cb) => db.query("SELECT * FROM PlayerStats", cb),
    getPlayerStatsById: (id, cb) => db.query("SELECT * FROM PlayerStats WHERE player_id=?", [id], cb),

    // ------------------ PlayerBattingStats ------------------
    getAllPlayerBattingStats: (cb) => db.query("SELECT * FROM PlayerBattingStats", cb),

    // ------------------ PlayerBowlingStats ------------------
    getAllPlayerBowlingStats: (cb) => db.query("SELECT * FROM PlayerBowlingStats", cb),

    // ------------------ PlayerFieldingStats ------------------
    getAllPlayerFieldingStats: (cb) => db.query("SELECT * FROM PlayerFieldingStats", cb),

    // ------------------ PlayerSeasonStats ------------------
    getAllPlayerSeasonStats: (cb) => db.query("SELECT * FROM PlayerSeasonStats", cb),

    // ------------------ PlayerRankings ------------------
    getAllPlayerRankings: (cb) => db.query("SELECT * FROM PlayerRankings", cb),

    // ------------------ PlayerInjuries ------------------
    getAllPlayerInjuries: (cb) => db.query("SELECT * FROM PlayerInjuries", cb),

    // ------------------ PlayerAvailability ------------------
    getAllPlayerAvailability: (cb) => db.query("SELECT * FROM PlayerAvailability", cb),
};

module.exports = statsModel;
