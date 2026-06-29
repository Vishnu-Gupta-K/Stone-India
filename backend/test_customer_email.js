import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

async function testCustomerEmail() {
    console.log('Testing sending an email as if to a customer...');

    const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT),
        secure: Number(process.env.SMTP_PORT) === 465,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });

    const userMail = {
        from: `"Stone India" <${process.env.SMTP_USER}>`,
        to: 'test-recipient@mailinator.com', // A public test inbox we can't check easily but can test sending
        subject: 'Thank you for your inquiry - Stone India',
        html: `
            <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
                <h2 style="color: #0056b3;">Hello Test,</h2>
                <p>Thank you for reaching out to <strong>Stone India</strong>.</p>
                <br>
                <p>Best Regards,</p>
                <p><strong>Stone India Team</strong></p>
            </div>
        `,
        text: 'Hello Test, Thank you for reaching out to Stone India. Best Regards, Stone India Team'
    };

    try {
        console.log('Sending customer email...');
        const info = await transporter.sendMail(userMail);
        console.log('✅ Customer Email sent:', info.messageId);
        console.log('Response:', info.response);
    } catch (error) {
        console.error('❌ Mail Error:', error.message);
    }
}

testCustomerEmail();
