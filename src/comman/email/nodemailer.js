
import nodemailer from "nodemailer";

// Create a transporter using SMTP
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  auth: {
    user: 'jehadeslam2111@gmail.com',
    pass: 'xtef brmo zvyf szjr',
  },
});

export async function sendMail(to, subject, html) {
    await transporter.sendMail({
        from: '"saraha-app" <jehadeslam2111@gmail.com>',
        to: to,
        subject: subject,
        html: html
    });
}
