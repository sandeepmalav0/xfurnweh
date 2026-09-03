const express = require("express");
const router = express.Router({mergeParams: true});  // here mergeParams se hamare parent ke req.params like id bhi yaha aayegi , use nahi karne par id yaha tak pahuch hi nahi payegi.
const wrapAsync = require("../utils/wrapAsync.js");
const {validateReview, isLoggedIn, isAuthor} = require("../middleware.js");

const reviewController = require("../controllers/reviews.js");

// Reviews - Post Route
router.post("/",validateReview,isLoggedIn,wrapAsync(reviewController.postReview));

// Reviews - Delete Route
router.delete("/:reviewId",isLoggedIn,isAuthor,wrapAsync(reviewController.destroyReview));

module.exports = router;