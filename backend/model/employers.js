const mongoose = require("mongoose");

const employerSchema = new mongoose.Schema({
  companyName: { 
    type: String, 
    required: true 
    },
  name: {
     type: String, 
     required: true
     },
  email: { 
    type: String, 
    required: true, 
    unique: true 
   },
  phone: { 
    type: String, 
    default: "N/A"
    },
  location: { 
    type: String, 
    default: "N/A" 
   },
  role: { 
    type: String, 
    default: "employer" 
}, // Agar aap single collection me role wise save karte ho toh
  createdAt: { 
    type: Date, 
    default: Date.now 
}
});

module.exports = mongoose.model("Employer", employerSchema);