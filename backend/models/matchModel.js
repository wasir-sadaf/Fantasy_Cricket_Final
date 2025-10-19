const db = require("../config/db.js");

const matchModel = {
    // ------------------ Matches ------------------
    getAllMatches: (cb) => db.query("SELECT * FROM Matches", cb),
    getMatchById: (id, cb) => db.query("SELECT * FROM Matches WHERE match_id=?", [id], cb),
    createMatch: (fixture_id, venue_id, match_date, match_time, cb) =>
        db.query("INSERT INTO Matches (fixture_id, venue_id, match_date, match_time) VALUES (?, ?, ?, ?)",
        [fixture_id, venue_id, match_date, match_time], cb),
    updateMatch: (id, fixture_id, venue_id, match_date, match_time, cb) =>
        db.query("UPDATE Matches SET fixture_id=?, venue_id=?, match_date=?, match_time=? WHERE match_id=?",
        [fixture_id, venue_id, match_date, match_time, id], cb),
    deleteMatch: (id, cb) => db.query("DELETE FROM Matches WHERE match_id=?", [id], cb),

    // ------------------ Fixtures ------------------
    getAllFixtures: (cb) => db.query("SELECT * FROM Fixtures", cb),
    getFixtureById: (id, cb) => db.query("SELECT * FROM Fixtures WHERE fixture_id=?", [id], cb),
    createFixture: (home_team_id, away_team_id, week_id, cb) =>
        db.query("INSERT INTO Fixtures (home_team_id, away_team_id, week_id) VALUES (?, ?, ?)",
        [home_team_id, away_team_id, week_id], cb),

    // ------------------ Venues ------------------
    getAllVenues: (cb) => db.query("SELECT * FROM Venues", cb),
    createVenue: (name, location, capacity, cb) =>
        db.query("INSERT INTO Venues (name, location, capacity) VALUES (?, ?, ?)",
        [name, location, capacity], cb),

    // ------------------ MatchOfficials ------------------
    getAllMatchOfficials: (cb) => db.query("SELECT * FROM MatchOfficials", cb),
    createMatchOfficial: (name, role, cb) =>
        db.query("INSERT INTO MatchOfficials (name, role) VALUES (?, ?)", [name, role], cb),

    // ------------------ MatchOfficialsAssignment ------------------
    getAllAssignments: (cb) =>
        db.query(`SELECT moa.*, mo.name AS official_name, mo.role 
                  FROM MatchOfficialsAssignment moa
                  JOIN MatchOfficials mo ON moa.official_id = mo.official_id`, cb),
    assignOfficial: (match_id, official_id, cb) =>
        db.query("INSERT INTO MatchOfficialsAssignment (match_id, official_id) VALUES (?, ?)", [match_id, official_id], cb)
};

module.exports = matchModel;
