// FOXTROT-189, FOXTROT-190: the sponsors API
const express = require("express");
const pool = require("../db.js");
const requireOfficial = require("../middleware/requireOfficial.js");

const router = express.Router();

function isWebLink(text) {
    return /^https?:\/\/\S+$/i.test(text);
}

function isLogo(text) {
    return /^\/\S+$/.test(text) || isWebLink(text);
}

// FOXTROT-190: GET /api/sponsors: anyone can see the active sponsors, no login needed.

router.get("/", async (request, response) => {
    try {
        const [rows] = await pool.query(
            `SELECT id, name, logo_url, website_url, coupon_url
             FROM sponsors
             WHERE is_active = TRUE
             ORDER BY display_order, name`
        );
        response.json(rows);
    } catch (error) {
        console.error("Loading sponsors failed:", error);
        response.status(500).json({ message: "Something went wrong. Please try again." });
    }
});

// FOXTROT-189: POST /api/sponsors: an official adds a sponsor.

router.post("/", requireOfficial, async (request, response) => {
    const { name, logo_url, website_url, coupon_url, display_order } = request.body || {};

    
    if (typeof name !== "string" || name.trim() === "" || name.trim().length > 100) {
        return response.status(400).json({ message: "A sponsor name (up to 100 characters) is required." });
    }
    if (typeof logo_url !== "string" || !isLogo(logo_url.trim()) || logo_url.trim().length > 255) {
        return response.status(400).json({ message: "A logo is required: a path starting with / or a link starting with http." });
    }

    
    if (website_url && (typeof website_url !== "string" || !isWebLink(website_url.trim()) || website_url.trim().length > 255)) {
        return response.status(400).json({ message: "The website must be a link starting with http." });
    }
    if (coupon_url && (typeof coupon_url !== "string" || !isWebLink(coupon_url.trim()) || coupon_url.trim().length > 255)) {
        return response.status(400).json({ message: "The coupon must be a link starting with http." });
    }
    if (display_order !== undefined && !Number.isInteger(display_order)) {
        return response.status(400).json({ message: "The display order must be a whole number." });
    }

    try {
        // placeholders
        const [result] = await pool.execute(
            `INSERT INTO sponsors (name, logo_url, website_url, coupon_url, display_order)
             VALUES (?, ?, ?, ?, ?)`,
            [
                name.trim(),
                logo_url.trim(),
                website_url ? website_url.trim() : null,
                coupon_url ? coupon_url.trim() : null,
                display_order ?? 0,
            ]
        );

        
        response.status(201).json({ id: result.insertId, message: "Sponsor added." });
    } catch (error) {
        console.error("Adding sponsor failed:", error);
        response.status(500).json({ message: "Something went wrong. Please try again." });
    }
});

module.exports = router;
