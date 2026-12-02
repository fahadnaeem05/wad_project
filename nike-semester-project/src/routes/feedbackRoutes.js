const r=require("express").Router(),c=require("../controllers/feedbackController"),{requireAdmin}=require("../middleware/auth");
r.post("/",c.create);r.get("/",requireAdmin,c.list);module.exports=r;
