require("dotenv").config();
const express = require("express");
// const connectDB = require("./config/db.js")
const Vehicle = require("./models/Vehicle.js");
const mongoose = require("mongoose")

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then (() => {
    console.log("MongoDB Connected");

    app.listen(5000, () => {
    console.log("Server Running 0n port 5000")
  });

  })
  .catch((err) => {
    console.error("DB conncetion failed", err.message);
  });

app.get("/api/vehicles", async (req,res) => {
    try {

      const vehicles = await Vehicle.find()
      // const vehicles = await Vehicle.find().select("VIN model battery_percentage");
      // const vehicles = await Vehicle.findOne({VIN : "12345"});
      // const vehicles = await Vehicle.findByIde(id);
      // const vehicles = await Vehicle.find({battery_percentage : {$lt : 20}});
      res.status(500).json(vehicles)
    }catch(error) {
      console.error(error)
      res.status(500).json({message : error.message})
    }
});

app.get("/api/vehicles/:id", async (req,res) => {
    try {

      // const vehicles = await Vehicle.find()
      // const vehicles = await Vehicle.find().select("VIN model battery_percentage");
      // const vehicles = await Vehicle.findOne({VIN : "12345"});
      const vehicles = await Vehicle.findById(req.params.id);
      // const vehicles = await Vehicle.find({battery_percentage : {$lt : 20}});
      res.status(500).json(vehicles)
    }catch(error) {
      console.error(error)
      res.status(500).json({message : error.message})
    }
});


app.post("/api/vehicles", async (req,res) => {
  try {
    // const vehicle = new Vehicle(req.body);
    // const savedVehicle = await vehicle.save();
    // res.status(201).json(savedVehicle);
    // const vehicle = await Vehicle.create(req.body);
    const {battery_percentage} = req.body;

    const vehicle = new Vehicle({
      ...req.body,
      battery_history : [
        {percentage : battery_percentage}
      ]
    });
    await vehicle.save();

    res.status(201).json(vehicle);

  }catch(error) {
    if (error.code === 11000) {
    res.status(400).json({message : "Vehicle VIN already exists"})
    }
    console.error(error);
    res.status(400).json({message : error.message})
  }
})

app.put("/api/vehicles/:id", async(req,res) => {
  try {
    const updatedVehicle = await Vehicle.findByIdAndUpdate(
      req.params.id,
      req.body,
      {new : true, runValidators : true}
    );
    if(!updatedVehicle) {
      return res.status(404).json({message : "Vehicle not found"});
    }
    res.status(201).json(updatedVehicle);
}catch (error) {
    res.status(400).json({message : error.message});
}
});


app.delete("/api/vehicles/:id", async(req,res) => {
  try {
    const deletedVehicle = await Vehicle.findByIdAndDelete(req.params.id);

    if(!deletedVehicle) {
      return res.status(404).json({message : "Vehicle Not Found"})
    }
    res.json({message : "Vehicle Deleted successfully",
      deletedVehicle : deletedVehicle})
  }catch (error) {
    res.status(400).json({message : error.message});
  }
});

// app.get("/", (req,res) => {
//   req.send("API is working");
// })

// connectDB();

// const newVehicle = async () => {
//   const vehicle = await Vehicle.create( {
//   VIN:"1235454145",
//   model : "maruti 400",
//   current_loc : "Mumbai",
//   battery_percentage : 85
// });
// console.log(vehicle);
// }

// newVehicle();

// const newVehicle = async () => {
//   const car = await Vehicle.create ({
//     VIN : "12345",
//     model : "Tesla Model 3"

//   });
//   console.log(car);

// }

// newVehicle();

// console.log(newVehicle);



// app.get("/", (req,res) => {
//   res.send("API is Running")
// });

// app.listen(5000, () => {
//   console.log("Server Running 0n port 3000")
// })