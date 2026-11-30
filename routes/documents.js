// foxtrot-292 
const express = require('express');
const pool = require('../db.js');
const router = express.Router();

// GET /api/documents: get all documents
router.get('/', async (req, res) => {
    try {
        const [rows] = await pool.query(
            `SELECT id, name, file_url, original_filename, mime_type, created_at
            FROM documents 
            ORDER BY name`
        );
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Something went wrong. Please try again.' });
    }
});

module.exports = router;