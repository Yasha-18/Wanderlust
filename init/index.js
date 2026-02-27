const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/Wanderlust";

main()
.then(()=>{
    console.log("connected to DB");
})
.catch((err)=>{
    console.log(err);
});

async function main(){
    await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
    await Listing.deleteMany({});  //it will delete an pre existing data
    initData.data = initData.data.map((obj) => ({ ...obj, owner: "6995920602e53fe0c8211d88"}));
    await Listing.insertMany(initData.data); // it will insert all te new given data 
    console.log("Data was initialized");
};

initDB();