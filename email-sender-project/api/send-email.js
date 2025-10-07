// This file runs securely on the Vercel server.
// It is exposed via the API endpoint: /api/send-email
const nodemailer = require('nodemailer');

// 1. IMPORTANT: Credentials MUST be pulled from Vercel Environment Variables
const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;

// 2. Create a Nodemailer transporter using the environment variables
const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: parseInt(SMTP_PORT), 
    secure: SMTP_PORT == 465, // Use SSL/TLS if port is 465
    auth: {
        user: SMTP_USER,
        pass: SMTP_PASS,
    },
});

// Main handler function for the Vercel API route
export default async function handler(req, res) {
    // Basic check for credentials setup
    if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
        console.error("SMTP Environment Variables are not set!");
        return res.status(500).json({ error: 'Server configuration error: SMTP credentials missing.' });
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method Not Allowed. Use POST.' });
    }

    try {
        const { to, from, subject, html } = req.body;

        if (!to || to.length === 0 || !from || !subject || !html) {
            return res.status(400).json({ error: 'Missing required email fields (recipients, sender, subject, html content).' });
        }
        
        // Ensure 'to' is a comma-separated string for Nodemailer (handles multiple recipients)
        const recipientList = Array.isArray(to) ? to.join(', ') : to;

        const mailOptions = {
            from: from,
            to: recipientList, 
            subject: subject,
            html: html,
        };

        // Send the email
        const info = await transporter.sendMail(mailOptions);

        console.log('Message sent: %s', info.messageId);

        return res.status(200).json({ 
            message: 'Email sent successfully!',
            messageId: info.messageId
        });

    } catch (error) {
        console.error('Error sending email:', error);
        // Respond with a generic error to the client for security
        return res.status(500).json({ 
            error: 'Failed to send email due to a server error. Check logs for details.'
        });
    }
}
