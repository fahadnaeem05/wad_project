require("dotenv").config();
const mongoose=require("mongoose"),bcrypt=require("bcryptjs");
const User=require("../src/models/User"),Product=require("../src/models/Product"),Order=require("../src/models/Order"),Feedback=require("../src/models/Feedback");
const products=[
["Everyday Essential Tee","shirts","Soft cotton regular-fit everyday tee.",4500,"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1000&q=90",24],
["Studio Graphic Shirt","shirts","Relaxed-fit graphic shirt for everyday wear.",3800,"https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1000&q=90",18],
["Performance Training Tee","shirts","Lightweight tee designed for active comfort.",4200,"https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=1000&q=90",15],
["Velocity Runner","shoes","Cushioned everyday running shoe.",18500,"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1000&q=90",12],
["Street Court Sneaker","shoes","Clean low-top silhouette for daily wear.",16900,"https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=1000&q=90",9],
["Pace Trainer","shoes","Sport-inspired daily training shoe.",21000,"https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=1000&q=90",7],
["Everyday Baseball Cap","caps","Curved brim with an easy adjustable fit.",2900,"https://images.unsplash.com/photo-1534215754734-18e55d13e346?auto=format&fit=crop&w=1000&q=90",30],
["Lightweight Sport Cap","caps","Lightweight cap for everyday movement.",3600,"https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=1000&q=90",20]
];
(async()=>{await mongoose.connect(process.env.MONGODB_URI);await Promise.all([User.deleteMany({}),Product.deleteMany({}),Order.deleteMany({}),Feedback.deleteMany({})]);const users=await User.insertMany(await Promise.all([
{name:"Project Admin",email:"admin@nikesport.test",passwordHash:bcrypt.hash("Admin12345",12),role:"admin"},
{name:"Ayesha Khan",email:"ayesha@example.com",passwordHash:bcrypt.hash("Student123",12)},
{name:"Hamza Ali",email:"hamza@example.com",passwordHash:bcrypt.hash("Student123",12)},
{name:"Sara Ahmed",email:"sara@example.com",passwordHash:bcrypt.hash("Student123",12)},
{name:"Usman Raza",email:"usman@example.com",passwordHash:bcrypt.hash("Student123",12)}
]));const docs=await Product.insertMany(products.map(p=>({name:p[0],category:p[1],description:p[2],price:p[3],image:p[4],stock:p[5]})));
const orders=[];for(let i=0;i<5;i++){const p=docs[i];orders.push({user:users[(i%4)+1]._id,items:[{product:p._id,name:p.name,quantity:1,unitPrice:p.price}],total:p.price,shippingAddress:`House ${10+i}, Street ${i+1}, Islamabad, Pakistan`,status:["Pending","Processing","Shipped","Delivered","Pending"][i]});}await Order.insertMany(orders);
await Feedback.insertMany([{name:"Ayesha Khan",email:"ayesha@example.com",rating:"Excellent",message:"Clean layout and easy navigation."},{name:"Hamza Ali",email:"hamza@example.com",rating:"Good",message:"Product categories are easy to browse."},{name:"Sara Ahmed",email:"sara@example.com",rating:"Good",message:"The product images look clear."},{name:"Usman Raza",email:"usman@example.com",rating:"Okay",message:"I would like more product filters."},{name:"Bilal Shah",email:"bilal@example.com",rating:"Excellent",message:"Simple and responsive student project."}]);
console.log("Seed complete: 5 users, 8 products, 5 orders, 5 feedback records.");console.log("Admin login: admin@nikesport.test / Admin12345 (change before deployment)");await mongoose.disconnect();})().catch(e=>{console.error(e);process.exit(1)});
