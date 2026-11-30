const path = require("node:path");
const nodemailer = require("nodemailer");

require("dotenv").config({ path: path.join(__dirname, "..", ".env"), quiet: true });

async function sendEmail(to, subject, text) {
    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS || !process.env.EMAIL_FROM) {
        throw new Error("Set EMAIL_USER, EMAIL_PASS, and EMAIL_FROM before sending email.");
    }

    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS,
        },
    });

    return transporter.sendMail({
        from: process.env.EMAIL_FROM,
        to,
        subject,
        text,
    });
}

module.exports = { sendEmail };
