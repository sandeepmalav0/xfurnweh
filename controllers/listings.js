const Listing = require("../models/listening.js");



module.exports.index = async (req,res)=>{
    const allListing = await Listing.find({});
    res.render("./listings/index.ejs",{allListing});
};
module.exports.renderNewForm = (req,res)=>{
    res.render("./listings/new.ejs");
};
module.exports.showListing = async (req,res)=>{
    let {id}=req.params;
    const listing = await Listing.findById(id)
        .populate({path:"reviews",populate:{path:"author"},})
        .populate("owner");

    if(!listing){
        req.flash("error","Listing does not exist!!");
        res.redirect("/listings");
    }else{
        res.render("./listings/show.ejs",{listing});
    }
};
module.exports.createListing = async (req,res,next)=>{
    let url = req.file.path;
    let filename = req.file.filename;

    const newlisting = new Listing(req.body.listing);
    newlisting.owner = req.user._id;
    newlisting.image = {url,filename};
    
    await newlisting.save();
    req.flash("success","New Listing created Successfully!");
    res.redirect("/listings");
};
module.exports.editListing = async (req,res)=>{
    let {id}= req.params;
    const listing = await Listing.findById(id);
    if(!listing){
        req.flash("error","Listing does not exist!!");
        return res.redirect("/listings");
    }
    let orgImgUrl = listing.image.url;
    orgImgUrl = orgImgUrl.replace("/upload","/upload/w_250")
    res.render("./listings/edit.ejs",{listing,orgImgUrl});
    
};
module.exports.updateListing = async (req,res)=>{
    let {id}= req.params;
    let listing = await Listing.findByIdAndUpdate(id,{...req.body.listing});
    
    if(req.file){
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = {url,filename};
        await listing.save();
    } 
    req.flash("success","Listing updated Successfully!");
    res.redirect(`/listings/${id}`);
};
module.exports.destroyListing = async (req,res)=>{
    let {id}= req.params;
    let deleteList = await Listing.findByIdAndDelete(id);
    console.log(deleteList);
    req.flash("success","Listing deleted Successfully!");
    res.redirect("/listings");
};