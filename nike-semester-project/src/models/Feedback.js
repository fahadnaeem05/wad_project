const mongoose=require("mongoose");
const feedbackSchema=new mongoose.Schema({name:{type:String,required:true,trim:true},email:{type:String,required:true,lowercase:true,trim:true},rating:{type:String,enum:["Excellent","Good","Okay","Needs improvement"],required:true},message:{type:String,required:true,maxlength:2000}},{timestamps:true});
module.exports=mongoose.model("Feedback",feedbackSchema);
