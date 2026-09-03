if(process.env.NODE_ENV != "production"){
    require("dotenv").config();
}
// console.log(process.env.SECRET);

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const customError = require("./utils/customError.js");
const session = require("express-session");
const {MongoStore} = require("connect-mongo");

const flash = require("connect-flash");
const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");

const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.engine("ejs",ejsMate);
app.use(express.static(path.join(__dirname,"/public")));


// const mongooseURL = "mongodb://127.0.0.1:27017/wonderlust";
const dbUrl = process.env.ATLAS_DB_URL;

main().then(()=>{
    console.log("Connected to DB");
}).catch((err)=> console.log(err));

async function main(){
    await mongoose.connect(dbUrl);
}

const store = MongoStore.create({
    mongoUrl: dbUrl,
    crypto:{
        secret:process.env.SECRET
    },
    touchAfter: 24*3600,
});
store.on("error",(err)=>{
    console.log("ERROR in MONGO Session Store : ",err);
});
const sessionOption = {
    store,
    secret:process.env.SECRET, 
    resave:false, 
    saveUninitialized:true,
    cookie: {
        expires : Date.now() + 1000*60*60*24*7,
        maxAge: 1000*60*60*24*7,
        httpOnly: true
    }
};

app.use(session(sessionOption));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

    // use static serialize and deserialize of model for passport session support
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req,res,next)=>{
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currUser = req.user;
    next();
}); 

// app.get("/testListing",async(req,res)=>{
//     let sampleListing = new Listing({
//         title: "My villa",
//         description:"on the beach",
//         price:1199,
//         location:"Goa",
//         country:"India"
//     });
//     await sampleListing.save();
//     console.log("sample listing");
//     res.send("All clear");
// });


// app.get("/user",async(req,res)=>{
//     let fakuser = new User({
//         email: "student@gmail.com",
//         username:"stuabc"
//     });
//     let registeredUser = await User.register(fakuser,"hello");
//     res.send(registeredUser);
// });

app.use("/listings",listingRouter);
app.use("/listings/:id/reviews",reviewRouter);
app.use("/",userRouter);


// Page not found Error Handle
app.use((req,res,next)=>{
    next(new customError(404,"Page not found!"));
});

// Error handler middleware
app.use((err,req,res,next)=>{
    let{status=500,message="some error!"}=err;
    // res.status(status).send(message);
    res.status(status).render("./listings/error.ejs",{message});
});

app.listen(8080,()=>{
    console.log("Server listening !");
})