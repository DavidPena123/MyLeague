const express = require("express");
const pool = require("../db.js");

const router = express.Router();

// GET /api/games/upcoming: retrieve upcoming games
router.get("/upcoming", async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT
        g.id,
        ht.name AS home_team,
        at.name AS away_team,
        g.game_date,
        g.game_time,
        f.name AS field,
        d.name AS division,
        g.status
      FROM games AS g
      JOIN teams AS ht ON g.home_team_id = ht.id
      JOIN teams AS at ON g.away_team_id = at.id
      JOIN fields AS f ON g.field_id = f.id
      JOIN divisions AS d ON g.division_id = d.id
      WHERE g.game_date >= CURDATE()
      ORDER BY g.game_date ASC, g.game_time ASC
    `);

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Something went wrong. Please try again."
    });
  }
});

module.exports = router;