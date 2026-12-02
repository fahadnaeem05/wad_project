const r=require("express").Router(),c=require("../controllers/productController"),{requireAdmin}=require("../middleware/auth");
r.get("/",c.list);r.get("/:id",c.get);r.post("/",requireAdmin,c.create);r.put("/:id",requireAdmin,c.update);r.delete("/:id",requireAdmin,c.remove);module.exports=r;
