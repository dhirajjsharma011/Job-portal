const nodemailer = require("nodemailer");

const SendEmail = async (options) => {
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL,
        pass: process.env.EMAIL_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.EMAIL,
      to: options.email,
      subject: options.subject,
      html: options.message,
    });

    console.log("Email sent successfully");

  } catch (error) {
    console.log("EMAIL ERROR =>", error);

    throw new Error(error.message);
  }
};

module.exports = SendEmail;