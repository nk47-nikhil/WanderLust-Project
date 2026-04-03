const Listing=require("../modals/listings");
const Review=require("../modals/reviews");
module.exports. isLoggedIn=(req,res,next)=>{
    if(req.isAuthenticated())  {
       
       return next();
     }
 
     else {
        req.session.url=req.originalUrl;
         req.flash("error","You must be logged in");
         res.redirect("/login");
     }
}

module.exports.saveRedirectUrl=(req,res,next)=>{
    if(req.session.url){
        res.locals.redUrl=req.session.url;
       
    }
    next();
}

module.exports.isOwner=async(req,res,next)=>{
    let {id}=req.params;
    let list=await Listing.findById(id);
    if(!list.owner.equals(req.user._id)){
       
         req.flash("error","Not authorized");
        return res.redirect(`/listings${id}`);
    }
    next();
}

module.exports.isAuthor=async(req,res,next)=>{
    let {id,revId}=req.params;
    let rev=Review.findById(revId);
    if(!rev.author.equals(req.user._id)){
        req.flash("error","Not authorized");
        return res.redirect(`/listings/${id}`);
    }
}


