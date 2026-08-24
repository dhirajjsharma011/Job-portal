const mongoose = require('mongoose');

const AboutUsSchema = new mongoose.Schema({
    title: {
        type: String,
        default: "About Our Job Portal"
    },
    description: {
        type: String,
        default: "Connecting Talent with Opportunity. We help professionals find their dream jobs and companies hire top talent."
    }
}, { timestamps: true });

// Model exports
module.exports = mongoose.model('aboutUs', AboutUsSchema);