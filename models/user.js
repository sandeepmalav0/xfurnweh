const mongoose = require("mongoose");
const {Schema} = mongoose;
const passportLocalMongoose = require("passport-local-mongoose").default;

const userSchema= new Schema({
    email:{
        type: String,
        required: true
    }
    // username and password passpoerLocalMongoose automatically ne pahle se hi define kar rakha he
});
userSchema.plugin(passportLocalMongoose);
module.exports = mongoose.model("User",userSchema);