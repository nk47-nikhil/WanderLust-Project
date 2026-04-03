const Listing=require("../modals/listings");
const Review=require("../modals/reviews");
module.exports.postRev=async(req,res,next)=>{
    let {id}=req.params;
    let list=await Listing.findById(id);
   let newReview=new Review(req.body);
   newReview.author=req.user._id;
   list.reviews.push(newReview);

  let rev=await newReview .save();
  
  await list.save();
  req.flash("success","New review created");
   res.redirect(`/listings/${list._id}`);
  
}

module.exports.dltRev=async(req,res,next)=>{
    let {id,revId}=req.params; 
 
    await Listing.findByIdAndUpdate(id,{$pull:{reviews:revId}}); 
    await Review.findByIdAndDelete(revId);
    req.flash("success","Review Deleted");
    res.redirect(`/listings/${id}`);
 }