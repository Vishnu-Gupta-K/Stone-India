import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import { body, validationResult } from 'express-validator';
import Contact from './models/Contact.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();

/* ─── SECURITY MIDDLEWARE ─────────────────────────────────── */
app.use(helmet({
    contentSecurityPolicy: false, // Allow inline scripts for SPA
    crossOriginEmbedderPolicy: false,
}));
app.use(morgan('combined'));

/* ─── CORS ────────────────────────────────────────────────── */
const ALLOWED_ORIGINS = [
    'http://localhost:5173',
    'http://localhost:5002',
    'http://localhost:3000',
    process.env.FRONTEND_URL,
].filter(Boolean);

app.use(cors({
    origin: (origin, callback) => {
        // Allow server-to-server or same-origin requests with no origin
        if (!origin || ALLOWED_ORIGINS.includes(origin)) return callback(null, true);
        callback(new Error(`CORS policy blocked origin: ${origin}`));
    },
    credentials: true,
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
}));

app.use(express.json({ limit: '2mb' }));

/* ─── RATE LIMITERS ──────────────────────────────────────── */
const contactLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many requests', code: 'RATE_LIMITED', retryAfter: '15 minutes' },
    skip: (req) => process.env.NODE_ENV === 'test',
});

const applyLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: 3,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many applications', code: 'RATE_LIMITED', retryAfter: '1 hour' },
    skip: (req) => process.env.NODE_ENV === 'test',
});

/* ─── SMTP TRANSPORT ─────────────────────────────────────── */
const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
});

transporter.verify((error) => {
    if (error) console.error('❌ SMTP Connection Error:', error.message);
    else console.log('✅ SMTP Server is ready to take messages');
});

/* ─── FILE UPLOAD ─────────────────────────────────────────── */
const storage = multer.memoryStorage();
const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
    fileFilter: (req, file, cb) => {
        const allowed = ['application/pdf', 'application/msword',
            'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
        if (allowed.includes(file.mimetype)) cb(null, true);
        else cb(new Error('Only PDF and Word documents are accepted'));
    },
});

/* ─── VALIDATION SCHEMAS ─────────────────────────────────── */
const contactValidators = [
    body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 120 }),
    body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('message').trim().notEmpty().withMessage('Message is required').isLength({ min: 10, max: 3000 }),
    body('company').optional().trim().isLength({ max: 150 }),
    body('phone').optional().trim().isLength({ max: 20 }),
    body('application').optional().trim().isLength({ max: 100 }),
    body('volume').optional().trim().isLength({ max: 50 }),
];

const applyValidators = [
    body('fullName').trim().notEmpty().withMessage('Full name is required').isLength({ max: 120 }),
    body('email').isEmail().normalizeEmail().withMessage('Valid email is required'),
    body('phone').trim().notEmpty().withMessage('Phone is required').isLength({ max: 20 }),
    body('appliedRole').trim().notEmpty().withMessage('Role is required').isLength({ max: 100 }),
];

/* ─── HELPER: Validation Error Responder ─────────────────── */
function checkValidation(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(422).json({
            error: 'Validation failed',
            code: 'VALIDATION_ERROR',
            fields: errors.array().map(e => ({ field: e.path, message: e.msg })),
        });
    }
    return null;
}

/* ─── ROUTES ─────────────────────────────────────────────── */

/* POST /api/contact */
app.post('/api/contact',
    contactLimiter,
    contactValidators,
    async (req, res) => {
        const validationError = checkValidation(req, res);
        if (validationError) return;

        console.log('📬 Received inquiry from:', req.body.email);
        try {
            const { name, email, company, phone, application, volume, message } = req.body;

            // Persist to DB (non-blocking failure)
            try {
                if (mongoose.connection.readyState === 1) {
                    const newContact = new Contact({ name, email, company, phone, application, volume, message });
                    await newContact.save();
                    console.log('💾 Saved to DB');
                }
            } catch (dbErr) {
                console.error('❌ DB Save Error:', dbErr.message);
            }

            const ownerMail = {
                from: `"Stone India" <${process.env.SMTP_USER}>`,
                to: process.env.NOTIFICATION_EMAIL || 'ev@stoneindia.com',
                subject: `New Inquiry: ${name} — ${application || 'General'}`,
                html: `
                    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                      <div style="background: linear-gradient(135deg,#b88e4c,#c57b57); padding: 24px 32px; border-radius: 12px 12px 0 0;">
                        <h2 style="color:#fff; margin:0;">New Business Inquiry</h2>
                      </div>
                      <div style="background:#f9fafb; padding: 28px 32px; border-radius: 0 0 12px 12px; border: 1px solid #e5e7eb;">
                        <p><strong>Name:</strong> ${name}</p>
                        <p><strong>Email:</strong> ${email}</p>
                        <p><strong>Company:</strong> ${company || 'N/A'}</p>
                        <p><strong>Phone:</strong> ${phone || 'N/A'}</p>
                        <p><strong>Application:</strong> ${application || 'N/A'}</p>
                        <p><strong>Volume:</strong> ${volume || 'N/A'}</p>
                        <hr />
                        <p><strong>Message:</strong></p>
                        <p style="white-space: pre-wrap;">${message}</p>
                      </div>
                    </div>
                `,
            };

            const userMail = {
                from: `"Stone India Team" <${process.env.SMTP_USER}>`,
                replyTo: process.env.NOTIFICATION_EMAIL || process.env.SMTP_USER,
                to: email,
                subject: 'Thank you for your inquiry — Stone India EV Batteries',
                html: `
                    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 560px; margin: 0 auto;">
                      <div style="background: linear-gradient(135deg,#b88e4c,#c57b57); padding: 28px 32px; border-radius: 12px 12px 0 0;">
                        <h2 style="color:#fff; margin:0; font-size:1.3rem;">Inquiry Received ✅</h2>
                        <p style="color:rgba(255,255,255,0.85); margin:6px 0 0; font-size:0.9rem;">Stone India EV Battery Manufacturing</p>
                      </div>
                      <div style="background:#f9fafb; padding: 28px 32px; border-radius: 0 0 12px 12px; border: 1px solid #e5e7eb;">
                        <p style="margin:0 0 16px;">Hello <strong>${name}</strong>,</p>
                        <p style="margin:0 0 16px;">Thank you for reaching out to Stone India. We have received your inquiry regarding <strong>${application || 'our EV battery products'}</strong>.</p>
                        <p style="margin:0 0 16px;">Our application engineers will review your requirements and respond with a preliminary technical proposal within <strong>24–48 business hours</strong>.</p>
                        <p style="margin:0 0 24px;">In the meantime, explore our full battery range at <a href="https://stoneindia.com" style="color:#b88e4c;">stoneindia.com</a>.</p>
                        <p style="margin:0;">Best Regards,<br/><strong>Stone India EV Battery Team</strong><br/><span style="color:#6B7280;font-size:0.85rem;">ev@stoneindia.com | +91 12345 67890</span></p>
                      </div>
                    </div>
                `,
            };

            const results = await Promise.allSettled([
                transporter.sendMail(ownerMail),
                transporter.sendMail(userMail),
            ]);

            const ownerMailSent = results[0].status === 'fulfilled';
            const userMailSent  = results[1].status === 'fulfilled';

            if (!ownerMailSent) console.error('❌ Owner mail failed:', results[0].reason?.message);
            if (!userMailSent)  console.error('❌ User mail failed:',  results[1].reason?.message);

            res.status(201).json({
                success: true,
                message: 'Inquiry received. We will respond within 24 hours.',
                details: { ownerNotified: ownerMailSent, userNotified: userMailSent },
            });
        } catch (error) {
            console.error('Contact Error:', error);
            res.status(500).json({ error: 'Internal Server Error', code: 'SERVER_ERROR' });
        }
    }
);

/* POST /api/apply */
app.post('/api/apply',
    applyLimiter,
    upload.fields([{ name: 'resume', maxCount: 1 }, { name: 'coverLetter', maxCount: 1 }]),
    applyValidators,
    async (req, res) => {
        const validationError = checkValidation(req, res);
        if (validationError) return;

        console.log('📬 Received job application for:', req.body.appliedRole || 'Unknown Role');
        try {
            const data = req.body;

            let applicationHtml = `
                <h3>New Job Application: ${data.appliedRole || 'General'}</h3>
                <h4>Personal Details</h4>
                <p><strong>Name:</strong> ${data.fullName}</p>
                <p><strong>Email:</strong> ${data.email}</p>
                <p><strong>Phone:</strong> ${data.phone}</p>
                <p><strong>Location:</strong> ${data.location || 'N/A'}</p>
                <p><strong>Candidate Type:</strong> ${data.candidateType || 'N/A'}</p>
            `;

            if (data.candidateType === 'Fresher') {
                applicationHtml += `
                    <h4>Fresher Details</h4>
                    <p><strong>Qualification:</strong> ${data.fresherQualification || 'N/A'}</p>
                    <p><strong>College/University:</strong> ${data.fresherCollege || 'N/A'}</p>
                    <p><strong>Year of Passing:</strong> ${data.fresherYear || 'N/A'}</p>
                    <p><strong>Score (CGPA/%):</strong> ${data.fresherScore || 'N/A'}</p>
                    <p><strong>Key Skills:</strong> ${data.fresherSkills || 'N/A'}</p>
                    <p><strong>Internships:</strong> ${data.fresherInternships || 'N/A'}</p>
                    <p><strong>Projects:</strong> ${data.fresherProjects || 'N/A'}</p>
                `;
            } else {
                applicationHtml += `
                    <h4>Experience Details</h4>
                    <p><strong>Total Experience:</strong> ${data.expTotal || 'N/A'}</p>
                    <p><strong>Current Company:</strong> ${data.expCompany || 'N/A'}</p>
                    <p><strong>Current Role:</strong> ${data.expRole || 'N/A'}</p>
                    <p><strong>Notice Period:</strong> ${data.expNotice || 'N/A'}</p>
                    <p><strong>Current CTC:</strong> ${data.expCurrentCtc || 'Not provided'}</p>
                    <p><strong>Expected CTC:</strong> ${data.expExpectedCtc || 'N/A'}</p>
                    <p><strong>Key Skills:</strong> ${data.expSkills || 'N/A'}</p>
                    <p><strong>Previous Companies:</strong> ${data.expPrev || 'N/A'}</p>
                `;
            }

            const attachments = [];
            if (req.files?.resume) {
                attachments.push({ filename: req.files.resume[0].originalname, content: req.files.resume[0].buffer });
            }
            if (req.files?.coverLetter) {
                attachments.push({ filename: req.files.coverLetter[0].originalname, content: req.files.coverLetter[0].buffer });
            }

            const mailOptions = {
                from: `"Stone India Careers" <${process.env.SMTP_USER}>`,
                replyTo: data.email,
                to: process.env.NOTIFICATION_EMAIL || 'careers@stoneindia.com',
                subject: `Job Application: ${data.fullName} — ${data.appliedRole || 'Careers'}`,
                html: applicationHtml,
                attachments,
            };

            await transporter.sendMail(mailOptions);
            console.log('✅ Application email sent with', attachments.length, 'attachments');

            const confirmationMail = {
                from: `"Stone India HR" <${process.env.SMTP_USER}>`,
                replyTo: process.env.NOTIFICATION_EMAIL || 'careers@stoneindia.com',
                to: data.email,
                subject: `Application Received — ${data.appliedRole || 'Stone India Careers'}`,
                html: `
                    <div style="font-family: Arial, sans-serif; line-height: 1.65; color: #333; max-width: 560px; margin: 0 auto;">
                      <div style="background: linear-gradient(135deg,#b88e4c,#c57b57); padding: 28px 32px; border-radius: 12px 12px 0 0;">
                        <h2 style="color:#fff; margin:0; font-size:1.3rem;">Application Received ✅</h2>
                        <p style="color:rgba(255,255,255,0.85); margin:6px 0 0; font-size:0.9rem;">Stone India — Careers</p>
                      </div>
                      <div style="background:#f9fafb; padding: 28px 32px; border-radius: 0 0 12px 12px; border: 1px solid #e5e7eb;">
                        <p style="margin:0 0 16px;">Hi <strong>${data.fullName}</strong>,</p>
                        <p style="margin:0 0 16px;">Thank you for applying for <strong>${data.appliedRole || 'an open role'}</strong> at Stone India. Your application has been received.</p>
                        <p style="margin:0 0 16px;">Our HR team will review your profile and respond within <strong>5–7 business days</strong> if your qualifications match our requirements.</p>
                        <p style="margin:0 0 24px;">Explore us at <a href="https://stoneindia.com" style="color:#b88e4c;">stoneindia.com</a>.</p>
                        <p style="margin:0;">Best Regards,<br/><strong>Stone India HR Team</strong><br/><span style="color:#6B7280;font-size:0.85rem;">careers@stoneindia.com</span></p>
                      </div>
                    </div>
                `,
            };

            try {
                await transporter.sendMail(confirmationMail);
                console.log('✅ Confirmation email sent to applicant:', data.email);
            } catch (mailErr) {
                console.error('⚠️ Could not send confirmation to applicant:', mailErr.message);
            }

            res.status(200).json({ success: true, message: 'Application submitted successfully' });
        } catch (error) {
            console.error('❌ Application Error:', error);
            res.status(500).json({ error: 'Internal Server Error', code: 'SERVER_ERROR', details: error.message });
        }
    }
);

/* GET /api/test */
app.get('/api/test', (req, res) => res.json({ status: 'ok', server: 'Stone India API', version: '2.0.0' }));

/* ─── STATIC FILES + SPA FALLBACK ────────────────────────── */
const staticPath = path.resolve(__dirname, '../frontend/dist');
console.log('📂 Static Assets Path:', staticPath);
app.use(express.static(staticPath));
app.use((req, res) => res.sendFile(path.join(staticPath, 'index.html')));

/* ─── GLOBAL ERROR HANDLER ───────────────────────────────── */
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
    console.error('Unhandled error:', err.message);
    res.status(500).json({ error: 'Internal Server Error', code: 'SERVER_ERROR' });
});

/* ─── START ───────────────────────────────────────────────── */
const PORT     = process.env.PORT     || 5002;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/stone_india';

mongoose.connect(MONGO_URI)
    .then(() => console.log('✅ Connected to MongoDB'))
    .catch(err => console.error('❌ MongoDB Error:', err.message));

app.listen(PORT, () => console.log(`🚀 Stone India API running at http://localhost:${PORT}`));
