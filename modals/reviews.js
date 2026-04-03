const mongoose=require("mongoose");
const { type, min } = require("../schema");
const { string, number, required } = require("joi");
const User=require("../modals/users");

const reviewSchema=new mongoose.Schema({
    comment:{
        type:String
    },
    rating:{
        type:Number,
        min:1,
        max:5,
        
    },
    createdAt:{
        type:Date,
        default: Date.now()
    },
    author:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }
    
});



const Review=mongoose.model("Review",reviewSchema);
module.exports=Review;