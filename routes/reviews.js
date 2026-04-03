const express=require("express");
const router=express.Router({mergeParams:true});
let {listingSchema,revSchema}=require("../schema");
const ExpressError=require("../utils/ExpressError");
const wrapAsync=require("../utils/WrapAsync");
const Listing = require("../modals/listings");
const Review=require("../modals/reviews");
const {isLoggedIn,isOwner,isAuthor}=require("../middlewares/checkLogin");
const revController=require("../controllers/reviews");

const revValidate=(req,res,next)=>{
    let {error}=revSchema.validate(req.body);
    if(error) throw new ExpressError(400,error.details[0].message);
    else next();
}

router.post("/",isLoggedIn,revValidate,wrapAsync(revController.postRev));

router.delete("/:revId",isLoggedIn,isAuthor,wrapAsync(revController.dltRev));

module.exports=router;
