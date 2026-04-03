const Listing=require("../modals/listings");
const {cloudinary}=require("../cloudinaryConfig");
module.exports.index=async(req,res,next)=>{
    let data=await Listing.find({});
    // console.log(data);
    res.render("listings/index",{data});

}

module.exports.renderNewForm=(req,res)=>{
    
    res.render("listings/new");
   
}

module.exports.show=async(req,res,next)=>{
    let{id}=req.params;
    let list=await Listing.findById(id).populate({path:"reviews",populate:{path:"author"}}).populate("owner");
    if(!list){
        req.flash("error","Not found");
       return res.redirect("/listings");
    }
    let reviews=list.reviews;
    // console.log(list);
     res.render("listings/show",{list,reviews});
    //  console.log(reviews);
}

module.exports.addListing=async(req,res,next)=>{

   let{path:url,filename}=req.file;
    let data=req.body;
  
    let list=new Listing(data);
    list.owner=req.user._id;
    // console.log(req.file);
    list.image={url,filename};
    await list.save();
    req.flash("success","Successfully created list")
    res.redirect("/listings");
   

}

module.exports.renderEdit=async(req,res,next)=>{
    let {id}=req.params;
    let list=await Listing.findById(id);
    if(!list){
        req.flash("error","Not found");
        return res.redirect("/listings");
       }
       let orgImgUrl=list.image.url;
       orgImgUrl=orgImgUrl.replace("/upload","/upload/w_250");

      
       return res.render("listings/edit",{list,orgImgUrl});

    
   
    
}

module.exports.update=async(req,res,next)=>{
    let {id}=req.params;
    let data=req.body;
    
    let listing=await Listing.findById(id);
    if(!listing){
        req.flash("error","Not found");
        return res.redirect("/listings");
       }

    
      await Listing.findByIdAndUpdate(id,{...data},{runValidators:true});
      if(req.file){
        await cloudinary.uploader.destroy(listing.image.filename);
        let url=req.file.path;
        let filename=req.file.filename;
  
        listing.image={url,filename};
       await listing.save();
      }
     
   req.flash("success","Updated successfully");
   res.redirect(`/listings/${id}`);

}

module.exports.dlt=async(req,res,next)=>{
    let {id}=req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success","Successfully Deleted");
    res.send("Done");
  }