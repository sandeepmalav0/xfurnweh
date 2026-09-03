const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const passport = require("passport");
const { saveRedirURL } = require("../middleware.js");

const userController = require("../controllers/users.js");

// sign up 
router.route("/signup")
  .get(userController.signUpGET)
  .post(wrapAsync(userController.signUpPOST));


// log in
router.route("/login")
  .get(userController.loginGet)
  .post(
    saveRedirURL,
    passport.authenticate("local",{
        failureRedirect:"/login",
        failureFlash: true }),
    userController.loginPost);

// log out
router.get("/logout",userController.logOut);

module.exports = router;