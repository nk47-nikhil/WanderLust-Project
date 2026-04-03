//To initialoze database

const mongoose=require("mongoose");
const {data}=require("./data.js");
const Listing=require("../modals/listings.js");
async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}

main().then(()=>{
    console.log("Connected to db");
}).catch(err=>console.log(err));

async function addData(){
    await Listing.insertMany(data);
}

addData();


