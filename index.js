if(process.env.NODE_ENV!="production"){
    require("dotenv").config();
}
const MongoStore=require("connect-mongo").default;
const express=require("express");
const app=express();
const path=require("path");
const methOver=require("method-override");
const ejsMate=require("ejs-mate");
app.engine("ejs",ejsMate);
app.use(methOver("_method"));
app.use(express.static(path.join(__dirname,"public")));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
const mongoose=require("mongoose");
const session=require("express-session");
const Joi = require('joi');
const flash=require("connect-flash");
const passport=require("passport");
const localStrategy=require('passport-local');
const User=require("./modals/users");


const ExpressError=require("./utils/ExpressError");
app.use(express.urlencoded({extended:true}));
const listings=require("./routes/listings");
const reviews=require("./routes/reviews");
const users=require("./routes/users");
const port=8080;

app.listen(port,()=>{
    console.log("App is listening");
});

const dbUrl=process.env.ATLAS_DB_URL;
async function main(){
    await mongoose.connect(dbUrl);
}

 const wrapAsync=require("./utils/WrapAsync");



main().then(()=>{
    console.log("Connected to db");
}).catch(err=>console.log(err));

const store=MongoStore.create({
    mongoUrl:dbUrl,
    crypto:{
        secret:process.env.SESSION_SECRET
    },
    touchAfter:24*60*60
});
store.on("error",(err)=>{
    console.log("Error in mongo store",err);
});
app.use(session({
    secret:process.env.SESSION_SECRET,
    resave:false,
    saveUninitialized:true,
    cookie:{
        expires:Date.now()+7*24*60*60*1000,
        maxAge:7*24*60*60*1000,
        httpOnly:true
    },
store

}));


app.use(passport.initialize());
app.use(passport.session());
app.use(flash());
app.use((req,res,next)=>{
    res.locals.successMsg=req.flash("success");
    res.locals.failureMsg=req.flash("error");
    res.locals.user=req.user;
    
    next();
});

passport.use(new localStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser()); 
app.use("/listings",listings);
app.use("/listings/:id/reviews",reviews);
app.use("/",users);




app.use((req,res,next)=>{
   next(new ExpressError(404,"Page not found"));
})

app.use((err,req,res,next)=>{
    let {statusCode=500,message="Some error occured"}=err;
    res.render("listings/error.ejs",{statusCode,message})
});



