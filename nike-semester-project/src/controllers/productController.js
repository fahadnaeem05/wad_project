const Product=require("../models/Product");
exports.list=async(req,res,next)=>{try{const q={isActive:true};if(req.query.category)q.category=req.query.category;if(req.query.search)q.name={$regex:req.query.search,$options:"i"};const sort=req.query.sort==="price_asc"?{price:1}:req.query.sort==="price_desc"?{price:-1}:{createdAt:-1};res.json(await Product.find(q).sort(sort));}catch(e){next(e)}};
exports.get=async(req,res,next)=>{try{const p=await Product.findById(req.params.id);if(!p)return res.status(404).json({message:"Product not found"});res.json(p)}catch(e){next(e)}};
exports.create=async(req,res,next)=>{try{res.status(201).json(await Product.create(req.body))}catch(e){next(e)}};
exports.update=async(req,res,next)=>{try{const p=await Product.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true});if(!p)return res.status(404).json({message:"Product not found"});res.json(p)}catch(e){next(e)}};
exports.remove=async(req,res,next)=>{try{const p=await Product.findByIdAndDelete(req.params.id);if(!p)return res.status(404).json({message:"Product not found"});res.json({message:"Product deleted"})}catch(e){next(e)}};
