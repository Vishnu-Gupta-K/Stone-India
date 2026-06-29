import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

async function testEmail() {
    console.log('Using SMTP Settings:');
    console.log('Host:', process.env.SMTP_HOST);
    console.log('Port:', process.env.SMTP_PORT);
    console.log('User:', process.env.SMTP_USER);

    const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT),
        secure: Number(process.env.SMTP_PORT) === 465,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });

    const userMail = {
        from: `"Stone India" <${process.env.SMTP_USER}>`,
        to: process.env.SMTP_USER, // sending to self for test
        subject: 'Email Test',
        text: 'This is a test email.'
    };

    try {
        console.log('Sending email...');
        const info = await transporter.sendMail(userMail);
        console.log('✅ Email sent:', info.messageId);
    } catch (error) {
        console.error('❌ Mail Error:', error.message);
    }
}

testEmail();
