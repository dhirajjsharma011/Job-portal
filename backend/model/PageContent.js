const mongoose = require('mongoose');

const PageContentSchema = new mongoose.Schema({
  // Hum ek hi document mein dono data store karenge taaki query aasani se ho sake
  aboutText: {
    type: String,
    required: true,
    default: "Welcome to our Job Portal. We connect talent with opportunities."
  },
  contactEmail: {
    type: String,
    required: true,
    default: "support@jobportal.com"
  },
  contactPhone: {
    type: String,
    default: "+1234567890"
  },
  contactAddress: {
    type: String,
    default: "123 Job Street, Tech City"
  }
}, { timestamps: true });

module.exports = mongoose.model('PageContent', PageContentSchema);