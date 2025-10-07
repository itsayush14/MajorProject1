const mongoose = require("mongoose");  
const Listing = require("../models/listing.js");
const initData = require("./data.js"); // this now exports { sampleListings }

const mongourl = "mongodb://127.0.0.1:27017/Homyfy";


main()
  .then(() => { 
    console.log("Connected to DB");
    initDB(); 
  })
  .catch((err) => { 
    console.log(err);
  });

async function main() {
  await mongoose.connect(mongourl, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
}


const initDB = async () => { 
  try {
    
    await Listing.deleteMany({});


    const listingsWithOwner = initData.sampleListings.map((obj) => ({
      ...obj,
      owner: "68dbe3324e666c151679ff78", 
    }));

    
    await Listing.insertMany(listingsWithOwner);
    console.log("Data was initialized successfully");  
  } catch (err) {
    console.log("Error initializing DB:", err);
  } finally {
    mongoose.connection.close();
  }
};
