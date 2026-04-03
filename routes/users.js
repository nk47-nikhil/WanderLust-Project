const express=require("express");
const router=express.Router({mergeParams:true});
const wrapAsync=require("../utils/WrapAsync");
const ExpressError=require("../utils/ExpressError");
const User=require("../modals/users");
const passport = require("passport");
const {isLoggedIn,saveRedirectUrl}=require("../middlewares/checkLogin");

router.route("/signup")
.get(wrapAsync(async(req,res,next)=>{
    res.render("users/reg.ejs");
}))
.post(wrapAsync(async(req,res,next)=>{
    // console.log(req.body);
    try{
        let {email,username,password}=req.body;
    
        let newUser=new User({email,username});
      let regUser= await User.register(newUser,password);
       req.login(regUser,(err)=>{
        if(err) return next(err);
        req.flash("success","User registered");
       res.redirect("/listings");
       });
       
    }catch(e){
        req.flash("error",e.message);
        res.redirect("/signup");
    }
   
}));

router.route("/login")
.get((req,res,next)=>{
    
    res.render("users/login.ejs");
})
.post(saveRedirectUrl,passport.authenticate("local",{failureRedirect:"/login",failureFlash:true}),wrapAsync(async(req,res,next)=>{
    req.flash("success","Logged in succesfully");
 //    console.log(req.locals.url);
 if(res.locals.redUrl)
    res.redirect(res.locals.redUrl);
 else res.redirect("/listings");
 }));
 
 router.get("/logout",isLoggedIn,(req,res,next)=>{
     req.logout(err=>{
         if(err) return next(err);
         req.flash(`success`,"Logged out");
         res.redirect("/listings");
     });
 });



module.exports=router;