const mongoose=require("mongoose");
const productSchema=new mongoose.Schema({name:{type:String,required:true,trim:true,maxlength:120},category:{type:String,enum:["shirts","shoes","caps"],required:true},description:{type:String,required:true,maxlength:1000},price:{type:Number,required:true,min:1},image:{type:String,required:true},stock:{type:Number,default:0,min:0},isActive:{type:Boolean,default:true}},{timestamps:true});
module.exports=mongoose.model("Product",productSchema);
