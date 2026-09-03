const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listening.js");

const mongooseURL = "mongodb://127.0.0.1:27017/wonderlust";
main().then(()=>{
    console.log("Connected to DB");
}).catch((err)=> console.log(err));

async function main(){
    await mongoose.connect(mongooseURL);
}

const initDB = async () => {
    await Listing.deleteMany({});
    initData.data = initData.data.map((ob)=> ({...ob, owner: '6a96bdbe28f584ca8d40ecfa'}));
    await Listing.insertMany(initData.data);
    console.log("data was initialised");
}
initDB();