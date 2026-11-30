const express = require("express");
const pool = require("../db.js");

const router = express.Router();

// GET /api/games/upcoming: retrieve upcoming games
router.get("/upcoming", async (req, res) => {
  try {
    const { division, limit, week } = req.query;

    // Validate division
    if (division !== undefined &&
        (typeof division !== "string" ||
         division.trim() === "")) {
      return res.status(400).json({
        message: "Invalid division."
      });
    }

    // Validate limit
    if (limit !== undefined &&
        (typeof limit !== "string" ||
         !/^[1-9]\d*$/.test(limit) ||
         !Number.isSafeInteger(Number(limit)))) {
      return res.status(400).json({
        message: "Limit must be a positive whole number."
      });
    }

    // Validate week
    if (week !== undefined && week !== "current") {
      return res.status(400).json({
        message: "Week must be current."
      });
    }

    let sql = `
    SELECT
        g.id,
        ht.name AS homeTeam,
        at.name AS awayTeam,
        g.game_date AS date,
        g.game_time AS time,
        f.name AS field,
        d.name AS division,
        g.status
      FROM games AS g
      JOIN teams AS ht ON g.home_team_id = ht.id
      JOIN teams AS at ON g.away_team_id = at.id
      JOIN fields AS f ON g.field_id = f.id
      JOIN divisions AS d ON g.division_id = d.id
      WHERE g.game_date >= CURDATE()
    `;

    const params = [];

    // Optional division filter
    if (division !== undefined) {
      if (/^\d+$/.test(division)) {
        sql += " AND g.division_id = ?";
        params.push(division);
      } else {
        sql += " AND d.name = ?";
        params.push(division.trim());
      }
    }

    // Optional current week filter (Monday to Sunday)
    if (week === "current") {
      sql += `
        AND g.game_date >= DATE_SUB(
          CURDATE(), INTERVAL WEEKDAY(CURDATE()) DAY
        )
        AND g.game_date < DATE_ADD(
          DATE_SUB(CURDATE(), INTERVAL WEEKDAY(CURDATE()) DAY),
          INTERVAL 7 DAY
        )
      `;
    }

    // Sort upcoming games
    sql += " ORDER BY g.game_date ASC, g.game_time ASC";

    // Optional result limit
    if (limit !== undefined) {
      sql += " LIMIT ?";
      params.push(Number(limit));
    }

    const [games] = await pool.query(sql, params);

    res.json(games);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Something went wrong. Please try again."
    });
  }
});

module.exports = router;