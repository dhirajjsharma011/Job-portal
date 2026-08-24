const mongoose = require("mongoose");

const jobSeekerSchema = new mongoose.Schema({

  name:{
    type:String,
    required:true
  },

  email:{
    type:String,
    required:true,
    unique:true
  },

  phone:{
    type:String
  },

  password:{
    type:String,
    required:true
  },

  photo:{
    type:String,
    default:""
  },

  resume:{
    type:String,
    default:""
  },

  resumeName:{
    type:String,
    default:""
  },

  skills:{
    type:String,
    default:"N/A"
  },

  experience:{
    type:String,
    default:"Fresher"
  },

  role:{
    type:String,
    default:"jobseeker"
  }

},{
  timestamps:true
});

module.exports = mongoose.model("JobSeeker",jobSeekerSchema);