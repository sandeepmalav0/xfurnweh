const Listing = require("./models/listening.js");
const Review = require("./models/reviews.js");
const customError = require("./utils/customError.js");
const {listingSchema,reviewSchema} = require("./schema.js");


module.exports.isLoggedIn = (req,res,next)=>{
    if(!req.isAuthenticated()){
        req.session.redirURL = req.originalUrl;
        req.flash("error","Login required for this Action!");
        return res.redirect("/login");
    }
    next();
};

module.exports.saveRedirURL = (req,res,next)=>{
    if(req.session.redirURL){
        res.locals.redirURL = req.session.redirURL;
    }
    next();
};

module.exports.isOwner = async(req,res,next)=>{
    let {id}= req.params;
    let listing = await Listing.findById(id);
    if(!listing.owner.equals(res.locals.currUser._id)){
        req.flash("error","You don't have permission.");
        return res.redirect(`/listings/${id}`);
    }
    next();
};

module.exports.validateListing = (req,res,next)=>{
    // if(!req.body.listing){
    //     throw new customError(400,"Send valid data!");
    // }
    
    let {error} = listingSchema.validate(req.body);
    if(error){
        let errMsg = error.details.map((el)=> el.message).join(",");
        // throw new customError(400,error);
        throw new customError(400,errMsg);
    }else{
        next();
    }
};

module.exports.validateReview = (req,res,next)=>{
    let {error} = reviewSchema.validate(req.body);
    if(error){
        let errMsg = error.details.map((el)=> el.message).join(",");
        throw new customError(400,errMsg);
    }else{
        next();
    }
};

module.exports.isAuthor = async(req,res,next)=>{
    let {id,reviewId}= req.params;
    let review = await Review.findById(reviewId);
    if(!review.author.equals(res.locals.currUser._id)){
        req.flash("error","You didn't create this review!");
        return res.redirect(`/listings/${id}`);
    }
    next();
};