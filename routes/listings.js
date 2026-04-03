const express=require("express");
const router=express.Router();
let {listingSchema,revSchema}=require("../schema");
const ExpressError=require("../utils/ExpressError");
const wrapAsync=require("../utils/WrapAsync");
const Listing = require("../modals/listings");
const passport=require("passport");
const {isLoggedIn,isOwner}=require("../middlewares/checkLogin");
const listingController=require("../controllers/listings");
const multer=require('multer');
const {storage}=require("../cloudinaryConfig");
const upload=multer({storage});
const listingValidate=((req,res,next)=>{
    let{error}= listingSchema.validate(req.body);
    if(error) throw new ExpressError(400,error.details[0].message);
    else next();
  });
  
router.route("/")
.get(wrapAsync(listingController.index))
.post(isLoggedIn,listingValidate,upload.single("image"),wrapAsync(listingController.addListing));


router.get("/new",isLoggedIn,(listingController.renderNewForm));

router.route("/:id")
.get(wrapAsync(listingController.show))
.patch(isLoggedIn,isOwner,upload.single("image"),listingValidate,wrapAsync(listingController.update))
.delete(isLoggedIn,isOwner,wrapAsync(listingController.dlt));



router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(listingController.renderEdit));

module.exports=router;

