const dotenv = require("dotenv");
dotenv.config({ path: "./config.env" });

const mongoose = require("mongoose");
const cors = require("cors");

const app = require("./app");

// =========================
// 🔹 MIDDLEWARE
// =========================
app.use(cors());
app.use(require("express").json());

// =========================
// 🔹 DATABASE CONNECTION
// =========================
let DB;

 if(process.env.NODE_ENV === 'development'){
    DB =process.env.DB_LOCAL
 }else{
    DB =process.env.DATABASE
 }

 console.log(process.env.DB_LOCAL);
 

 mongoose.connect(DB).then(()=>console.log('✅ MongoDB connected!')).catch((err)=>{
    console.log('DB connection failed!', err);
 });

// =========================
// 🔹 START SERVER
// =========================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// =========================
// 🔥 GLOBAL ERROR HANDLER (ADD HERE)
// =========================
process.on("unhandledRejection", (err) => {
  console.log("UNHANDLED REJECTION:", err);
});