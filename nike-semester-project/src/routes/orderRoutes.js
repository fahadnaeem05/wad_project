const r=require("express").Router(),c=require("../controllers/orderController"),{requireAuth}=require("../middleware/auth");
r.post("/",requireAuth,c.create);r.get("/mine",requireAuth,c.mine);module.exports=r;
