import express from 'express';
import path from 'path';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// API route to send email with title "Customer Details" immediately upon scheduling
app.post('/api/send-email', async (req, res) => {
  try {
    const {
      clientName,
      clientPhone,
      clientGender,
      clientEmail,
      bookingRef,
      services,
      specialistName,
      date,
      timeSlot,
      beveragePreference,
      totalAmount,
      notes,
    } = req.body;

    const recipient = process.env.NOTIFICATION_EMAIL || 'amarnath.vija@gmail.com';
    const subject = 'Customer Details';

    const formattedServices = Array.isArray(services)
      ? services.map((s: any) => (typeof s === 'string' ? s : `${s.name} (₹${s.price})`)).join(', ')
      : services || 'N/A';

    const textBody = `CUSTOMER DETAILS & BOOKING CONFIRMATION
=======================================

CLIENT DETAILS:
• Full Name: ${clientName || 'N/A'}
• Mobile Phone: ${clientPhone || 'N/A'}
• Gender: ${clientGender || 'Female'}
• Email Address: ${clientEmail || 'N/A'}

APPOINTMENT DETAILS:
• Booking Reference: ${bookingRef || 'N/A'}
• Scheduled Date: ${date || 'N/A'}
• Scheduled Time Slot: ${timeSlot || 'N/A'}
• Assigned Specialist: ${specialistName || 'Flora Vance'}
• Selected Services: ${formattedServices}
• Welcome Beverage Preference: ${beveragePreference || 'Organic Rose Lavender Tea'}
• Total Payable Amount: ₹${totalAmount || 0}
• Special Notes: ${notes || 'None'}

Sent automatically from Bloom Theory Salon & Spa Direct Scheduling Portal.
`;

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; background-color: #0F140F; color: #EAF2EA; padding: 24px; border-radius: 8px; max-width: 600px; margin: 0 auto; border: 1px solid #283528;">
        <div style="border-b: 1px solid #2A3B2A; padding-bottom: 16px; margin-bottom: 20px;">
          <h2 style="color: #D4A373; margin: 0; font-size: 22px; text-transform: uppercase; letter-spacing: 1px;">Customer Details</h2>
          <p style="color: #829682; font-size: 12px; margin-top: 4px;">New Salon Appointment Scheduled</p>
        </div>

        <div style="background-color: #172017; padding: 16px; border-radius: 6px; margin-bottom: 16px; border: 1px solid #283528;">
          <h3 style="color: #EAF2EA; margin-top: 0; font-size: 14px; text-transform: uppercase; border-bottom: 1px solid #243024; padding-bottom: 8px;">Client Profile</h3>
          <p style="margin: 6px 0; font-size: 13px;"><strong style="color: #D4A373;">Full Name:</strong> ${clientName || 'N/A'}</p>
          <p style="margin: 6px 0; font-size: 13px;"><strong style="color: #D4A373;">Mobile Phone:</strong> ${clientPhone || 'N/A'}</p>
          <p style="margin: 6px 0; font-size: 13px;"><strong style="color: #D4A373;">Gender:</strong> ${clientGender || 'Female'}</p>
          <p style="margin: 6px 0; font-size: 13px;"><strong style="color: #D4A373;">Email:</strong> ${clientEmail || 'N/A'}</p>
        </div>

        <div style="background-color: #172017; padding: 16px; border-radius: 6px; margin-bottom: 16px; border: 1px solid #283528;">
          <h3 style="color: #EAF2EA; margin-top: 0; font-size: 14px; text-transform: uppercase; border-bottom: 1px solid #243024; padding-bottom: 8px;">Booking Summary</h3>
          <p style="margin: 6px 0; font-size: 13px;"><strong style="color: #D4A373;">Booking Ref:</strong> ${bookingRef || 'N/A'}</p>
          <p style="margin: 6px 0; font-size: 13px;"><strong style="color: #D4A373;">Date & Time:</strong> ${date} at ${timeSlot}</p>
          <p style="margin: 6px 0; font-size: 13px;"><strong style="color: #D4A373;">Specialist:</strong> ${specialistName || 'Flora Vance'}</p>
          <p style="margin: 6px 0; font-size: 13px;"><strong style="color: #D4A373;">Services:</strong> ${formattedServices}</p>
          <p style="margin: 6px 0; font-size: 13px;"><strong style="color: #D4A373;">Beverage:</strong> ${beveragePreference || 'Organic Rose Lavender Tea'}</p>
          <p style="margin: 6px 0; font-size: 14px; font-weight: bold;"><strong style="color: #D4A373;">Total Payable:</strong> ₹${totalAmount || 0}</p>
        </div>

        <p style="font-size: 11px; color: #7C907C; text-align: center; margin-top: 20px;">
          Bloom Theory Salon & Spa • 142 Magnolia Ave, Suite B, Floral District
        </p>
      </div>
    `;

    // Transporter configuration
    let transporter;
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT) || 587,
        secure: Number(process.env.SMTP_PORT) === 465,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });
    } else {
      // Create Ethereal test account for direct background dispatch
      const testAccount = await nodemailer.createTestAccount();
      transporter = nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587,
        secure: false,
        auth: {
          user: testAccount.user,
          pass: testAccount.pass,
        },
      });
    }

    const mailOptions = {
      from: '"Bloom Theory Scheduling" <no-reply@bloomtheory.com>',
      to: recipient,
      subject: subject, // "Customer Details"
      text: textBody,
      html: htmlBody,
    };

    const info = await transporter.sendMail(mailOptions);
    const previewUrl = nodemailer.getTestMessageUrl(info);

    console.log('[DIRECT MAIL DISPATCH] Mail successfully sent directly to:', recipient);
    console.log('[DIRECT MAIL DISPATCH] Subject/Title:', subject);
    console.log('[DIRECT MAIL DISPATCH] Message ID:', info.messageId);
    if (previewUrl) {
      console.log('[DIRECT MAIL DISPATCH] Preview URL:', previewUrl);
    }

    return res.status(200).json({
      success: true,
      message: `Direct mail sent to ${recipient}`,
      subject,
      recipient,
      messageId: info.messageId,
      previewUrl: previewUrl || null,
    });
  } catch (error: any) {
    console.error('[DIRECT MAIL ERROR]', error);
    return res.status(500).json({
      success: false,
      error: error?.message || 'Failed to dispatch direct email',
    });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Vite middleware for development vs static build for production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
