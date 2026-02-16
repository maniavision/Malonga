const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// Email transporter configuration
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_PASSWORD
    }
});

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
    try {
        const { name, companyName, email, phone, subject, message } = req.body;

        // Validate required fields
        if (!name || !email || !subject || !message) {
            return res.status(400).json({
                success: false,
                message: 'Missing required fields'
            });
        }

        // Email content for the cabinet
        const htmlContent = `
            <h2>Nouvelle demande de contact</h2>
            <p><strong>Nom:</strong> ${name}</p>
            <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
            ${companyName ? `<p><strong>Entreprise:</strong> ${companyName}</p>` : ''}
            ${phone ? `<p><strong>Téléphone:</strong> ${phone}</p>` : ''}
            <p><strong>Domaine:</strong> ${subject}</p>
            <h3>Message:</h3>
            <p>${message.replace(/\n/g, '<br>')}</p>
        `;

        // Email to cabinet
        await transporter.sendMail({
            from: process.env.GMAIL_USER,
            to: 'contact@avocatshm.com',
            subject: `Nouvelle demande de contact - ${subject}`,
            html: htmlContent,
            replyTo: email
        });

        // Confirmation email to user
        const confirmationHtml = `
            <h2>Merci pour votre message</h2>
            <p>Bonjour ${name},</p>
            <p>Nous avons bien reçu votre demande de contact. Notre équipe vous répondra dans les plus brefs délais (maximum 24h).</p>
            <p>Cordialement,<br>Cabinet Hérold MALONGA</p>
        `;

        await transporter.sendMail({
            from: process.env.GMAIL_USER,
            to: email,
            subject: 'Confirmation de réception - Cabinet Hérold MALONGA',
            html: confirmationHtml
        });

        res.json({
            success: true,
            message: 'Message sent successfully'
        });

    } catch (error) {
        console.error('Email error:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to send message. Please try again later.'
        });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
