const db = require("../config/db.js");

const leagueModel = {
    // ------------------ Leagues ------------------
    getAllLeagues: (cb) => db.query("SELECT * FROM Leagues", cb),
    getLeagueById: (id, cb) => db.query("SELECT * FROM Leagues WHERE league_id=?", [id], cb),
    createLeague: (name, type, start_date, end_date, cb) =>
        db.query("INSERT INTO Leagues (name, type, start_date, end_date) VALUES (?, ?, ?, ?)", 
        [name, type, start_date, end_date], cb),
    updateLeague: (id, name, type, start_date, end_date, cb) =>
        db.query("UPDATE Leagues SET name=?, type=?, start_date=?, end_date=? WHERE league_id=?", 
        [name, type, start_date, end_date, id], cb),
    deleteLeague: (id, cb) => db.query("DELETE FROM Leagues WHERE league_id=?", [id], cb),

    // ------------------ Private Leagues with members ------------------
    getAllLeaguesWithMembers: (cb) => {
        const sql = `
            SELECT 
                FPL.fpl_id, FPL.name AS league_name, FPL.created_by,
                U.user_id, U.name AS member_name
            FROM FantasyPrivateLeagues FPL
            LEFT JOIN FantasyPrivateLeagueMembers FPLM 
                   ON FPL.fpl_id = FPLM.private_league_id
            LEFT JOIN Users U 
                   ON FPLM.user_id = U.user_id
        `;

        db.query(sql, (err, rows) => {
            if (err) return cb(err);

            const leaguesMap = {};
            rows.forEach(row => {
                if (!leaguesMap[row.fpl_id]) {
                    leaguesMap[row.fpl_id] = {
                        fpl_id: row.fpl_id,
                        name: row.league_name,
                        created_by: row.created_by,
                        members: []
                    };
                }
                if (row.user_id) {
                    leaguesMap[row.fpl_id].members.push({
                        user_id: row.user_id,
                        name: row.member_name
                    });
                }
            });

            cb(null, Object.values(leaguesMap));
        });
    },

    // ------------------ FantasyPrivateLeagues ------------------
    getAllFantasyPrivateLeagues: (cb) => db.query("SELECT * FROM FantasyPrivateLeagues", cb),
    getFantasyPrivateLeagueById: (id, cb) => db.query("SELECT * FROM FantasyPrivateLeagues WHERE fpl_id=?", [id], cb),
    createFantasyPrivateLeague: (league_id, name, password, entry_fee, cb) =>
        db.query("INSERT INTO FantasyPrivateLeagues (league_id, name, password, entry_fee) VALUES (?, ?, ?, ?)",
        [league_id, name, password, entry_fee], cb),

    // ------------------ FantasyPrivateLeagueMembers ------------------
    getMembers: (fpl_id, cb) =>
        db.query(`SELECT fplm.member_id, u.name, u.email 
                  FROM FantasyPrivateLeagueMembers fplm
                  JOIN Users u ON fplm.user_id = u.user_id
                  WHERE fplm.private_league_id=?`, [fpl_id], cb),
    addMember: (fpl_id, user_id, cb) =>
        db.query("INSERT INTO FantasyPrivateLeagueMembers (private_league_id, user_id) VALUES (?, ?)", [fpl_id, user_id], cb),

    // ------------------ EntryFees ------------------
    getEntryFees: (cb) => db.query("SELECT * FROM EntryFees", cb),
    createEntryFee: (fpl_id, amount, cb) =>
        db.query("INSERT INTO EntryFees (fpl_id, amount) VALUES (?, ?)", [fpl_id, amount], cb),

    // ------------------ Prizes ------------------
    getPrizes: (cb) => db.query("SELECT * FROM Prizes", cb),
    createPrize: (fpl_id, position, amount, cb) =>
        db.query("INSERT INTO Prizes (fpl_id, position, amount) VALUES (?, ?, ?)", [fpl_id, position, amount], cb),

    // ------------------ Sponsorships ------------------
    getSponsorships: (cb) => db.query("SELECT * FROM Sponsorships", cb),
    createSponsorship: (league_id, sponsor_name, amount, cb) =>
        db.query("INSERT INTO Sponsorships (league_id, sponsor_name, amount) VALUES (?, ?, ?)", [league_id, sponsor_name, amount], cb),

    // ------------------ Ads ------------------
    getAds: (cb) => db.query("SELECT * FROM Ads", cb),
    createAd: (league_id, ad_text, image_url, cb) =>
        db.query("INSERT INTO Ads (league_id, ad_text, image_url) VALUES (?, ?, ?)", [league_id, ad_text, image_url], cb),
};

module.exports = leagueModel;
