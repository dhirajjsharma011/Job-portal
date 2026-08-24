const mongoose = require('mongoose');
const postJobScehema = new mongoose.Schema({

    category:{
        type:String
    },
    jobTitle:{
        type:String
    },
    jobType:{
       type:String
    },
    salary:{
       type:String 
    },
    skill:{
       type:String 
    },
    expirence:{
       type:String
    },
    location:{
       type:String 
    },
    date:{
        type:String
    },
    description:{
        type:String 
    }
    
})

module.exports = mongoose.model("Job",postJobScehema);