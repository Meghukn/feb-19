const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema({
  VIN : {
    type : String,
    required : [true, "VIN is required"],
    unique : true,
    uppercase : true,
    trim : true,
    validate : {
      validator : function(v) {
        return v.length === 17;
      },
      message : "VIN must be 17 charachters exactly"
    }
  },

  model : {
    type : String
  },

  current_loc : {
    type : String
  },

  battery_percentage : {
    type : Number,
    required : true,
    min : [0,"battery cannot be less than 0"],
    max : [100 , "battery cannot be more than 100"]
  },

  battery_history : [ 
    {
    percentage : Number,
    recordedAt : {
      type : Date,
      default : Date.now
    }
    }
  ]

}, {timestamps : true})

module.exports = mongoose.model("Vehicle", vehicleSchema);