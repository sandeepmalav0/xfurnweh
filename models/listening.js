const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./reviews.js");

const listeningSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    description:{
        type : String
    },
    image :{
        url: String,
        filename: String
    },
    price : {
        type: Number,
        min: 0
    },
    location :{
        type:String
    },
    country:{
        type:String
    },
    reviews:[
        {
            type: Schema.Types.ObjectId,
            ref : "Review"
        }
    ],
    owner:{
        type: Schema.Types.ObjectId,
        ref : "User"
    }
});

// post middleware for mongoose
listeningSchema.post("findOneAndDelete",async(listing)=>{
    if(listing){
        await Review.deleteMany({_id: {$in: listing.reviews}});
    }
});

const Listening = mongoose.model("Listening",listeningSchema);
module.exports = Listening;