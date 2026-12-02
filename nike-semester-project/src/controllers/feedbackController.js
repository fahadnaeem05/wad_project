const Feedback=require("../models/Feedback");
exports.create=async(req,res,next)=>{try{const {name,email,rating,message}=req.body;res.status(201).json(await Feedback.create({name,email,rating,message}))}catch(e){next(e)}};
exports.list=async(req,res,next)=>{try{res.json(await Feedback.find().sort({createdAt:-1}))}catch(e){next(e)}};
