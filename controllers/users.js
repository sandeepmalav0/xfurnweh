const User = require("../models/user.js");


module.exports.signUpGET = (req,res)=>{
    res.render("./users/signup.ejs");
};
module.exports.signUpPOST = async(req,res)=>{
    try{
        let {username,email,password}=req.body;
        const newUser = await new User({email,username});
        const registerUser = await User.register(newUser,password);
        req.login(registerUser,(err)=>{
            if(err){
                return next(err);
            }
            req.flash("success","New User Registered Successfully!");
            res.redirect("/listings");
        });
    }catch(e){
        req.flash("error",e.message);
        res.redirect("/signup");
    }
};
module.exports.loginGet = (req,res)=>{
    res.render("./users/login.ejs");
};
module.exports.loginPost = async(req,res)=>{
       req.flash("success","Welcome back to xfurnweh!");
       let redirectUrl = res.locals.redirURL || "/listings";
       res.redirect(redirectUrl);
};
module.exports.logOut = (req,res,next)=>{
    req.logout((err)=>{
        if(err){
            next(err);
        }
        req.flash("success","You are Log Out now!");
        res.redirect("/listings");
    })
};