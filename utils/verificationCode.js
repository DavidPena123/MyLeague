const { randomInt } = require("node:crypto");
const argon2 = require("argon2");
const pool = require("../db.js");
const { sendEmail } = require("./sendEmail.js");

async function createAndSendCode(userId, email) {
    const code = randomInt(100000, 1000000).toString();
    const codeHash = await argon2.hash(code);
    const connection = await pool.getConnection();

    try {
        await connection.beginTransaction();
        await connection.execute(
            "DELETE FROM email_verifications WHERE user_id = ?",
            [userId]
        );
        await connection.execute(
            "INSERT INTO email_verifications (user_id, code_hash, expires_at, last_sent_at) VALUES (?, ?, DATE_ADD(NOW(), INTERVAL 15 MINUTE), NOW())",
            [userId, codeHash]
        );
        await connection.commit();
    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }

    await sendEmail(
        email,
        "Your Tracy Babe Ruth confirmation code",
        `Your confirmation code is: ${code}\n\nThis code expires in 15 minutes.\n\nIf you didn’t create an account, you can ignore this email.`
    );
}

module.exports = { createAndSendCode };
