const mongoose = require('mongoose');

const ContactUsSchema = new mongoose.Schema({
    email: {
        type: String,
        default: "support@jobportal.com"
    },
    phone: {
        type: String,
        default: "+1 (800) 123-4567"
    },
    address: {
        type: String,
        default: "102, Tech Park, Phase-2, Sector 62, Noida, India"
    }
}, { timestamps: true });

// Model exports
module.exports = mongoose.model('contactUs', ContactUsSchema);