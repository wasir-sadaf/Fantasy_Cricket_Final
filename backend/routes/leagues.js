const express = require("express");
const router = express.Router();
const {createLeague, getAllLeague, getLeagueById, getUserLeagues} = require("../controllers/leagueController");

router.post("/", createLeague);
router.get("/", getAllLeague);
router.get("/:id", getLeagueById);
router.get("/user/:user_id", getUserLeagues);

module.exports = router;