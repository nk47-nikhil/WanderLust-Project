const { required } = require("joi");
const mongoose=require("mongoose");
const Review=require("./reviews");
const User=require("./users");

const listSchema=new mongoose.Schema({
    title:{
        type: String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    image:{
        url:String,
         filename:String
       
       },
    price:{
        type:Number
    },
    location:{
        type:String
        
    },
    country:{
        type:String
       
    },
    reviews:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Review"
    }],
    owner:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }
});

listSchema.post("findOneAndDelete",async(doc)=>{
    if(doc.reviews.length>0){
      await  Review.deleteMany({_id:{$in:doc.reviews}});
}
    });
  



const Listing=mongoose.model("listing",listSchema);
module.exports=Listing;