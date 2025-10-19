const db = require("../config/db.js");

const fantasyModel = {
    // ------------------ RealTeams ------------------
    getAllRealTeams: (cb) => db.query("SELECT * FROM RealTeams", cb),
    getRealTeamById: (id, cb) => db.query("SELECT * FROM RealTeams WHERE team_id=?", [id], cb),
    createRealTeam: (name, city, cb) => db.query("INSERT INTO RealTeams (name, city) VALUES (?, ?)", [name, city], cb),

    // ------------------ Players ------------------
    getAllPlayers: (cb) => db.query("SELECT * FROM Players", cb),
    getPlayerById: (id, cb) => db.query("SELECT * FROM Players WHERE player_id=?", [id], cb),
    createPlayer: (name, role, real_team_id, cb) =>
        db.query("INSERT INTO Players (name, role, real_team_id) VALUES (?, ?, ?)", [name, role, real_team_id], cb),

    // ------------------ FantasyTeams ------------------
    getAllFantasyTeams: (cb) => db.query("SELECT * FROM FantasyTeams", cb),
    getFantasyTeamById: (id, cb) => db.query("SELECT * FROM FantasyTeams WHERE fantasy_team_id=?", [id], cb),
    createFantasyTeam: (user_id, name, league_id, cb) =>
        db.query("INSERT INTO FantasyTeams (user_id, name, league_id) VALUES (?, ?, ?)", [user_id, name, league_id], cb),

    // ------------------ FantasyTeamPlayers ------------------
    getFantasyTeamPlayers: (fantasy_team_id, cb) => 
        db.query(
            `SELECT ftp.*, p.name AS player_name, p.role
             FROM FantasyTeamPlayers ftp
             JOIN Players p ON ftp.player_id = p.player_id
             WHERE ftp.fantasy_team_id=?`, 
            [fantasy_team_id], cb
        ),
    addFantasyTeamPlayer: (fantasy_team_id, player_id, cb) =>
        db.query("INSERT INTO FantasyTeamPlayers (fantasy_team_id, player_id) VALUES (?, ?)", [fantasy_team_id, player_id], cb),

    // ------------------ FantasyTransfers ------------------
    getFantasyTransfers: (cb) => db.query("SELECT * FROM FantasyTransfers", cb),
    createFantasyTransfer: (fantasy_team_id, player_out_id, player_in_id, transfer_date, cb) =>
        db.query("INSERT INTO FantasyTransfers (fantasy_team_id, player_out_id, player_in_id, transfer_date) VALUES (?, ?, ?, ?)",
                 [fantasy_team_id, player_out_id, player_in_id, transfer_date], cb),

    // ------------------ FantasyTeamHistory ------------------
    getFantasyTeamHistory: (fantasy_team_id, cb) =>
        db.query("SELECT * FROM FantasyTeamHistory WHERE fantasy_team_id=?", [fantasy_team_id], cb),

    // ------------------ FantasyCaptainHistory ------------------
    getFantasyCaptainHistory: (fantasy_team_id, cb) =>
        db.query("SELECT * FROM FantasyCaptainHistory WHERE fantasy_team_id=?", [fantasy_team_id], cb),

    // ------------------ FantasyBudget ------------------
    getFantasyBudget: (fantasy_team_id, cb) =>
        db.query("SELECT * FROM FantasyBudget WHERE fantasy_team_id=?", [fantasy_team_id], cb),
    updateFantasyBudget: (fantasy_team_id, budget, cb) =>
        db.query("UPDATE FantasyBudget SET budget=? WHERE fantasy_team_id=?", [budget, fantasy_team_id], cb),
};

module.exports = fantasyModel;
