const mongoose=require("mongoose");
const orderSchema=new mongoose.Schema({user:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},items:[{product:{type:mongoose.Schema.Types.ObjectId,ref:"Product",required:true},name:String,quantity:{type:Number,min:1,required:true},unitPrice:{type:Number,min:0,required:true}}],total:{type:Number,required:true,min:0},status:{type:String,enum:["Pending","Processing","Shipped","Delivered","Cancelled"],default:"Pending"},shippingAddress:{type:String,required:true}},{timestamps:true});
module.exports=mongoose.model("Order",orderSchema);
