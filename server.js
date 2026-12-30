const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

//middleware
app.use(express.json());
app.use (express.urlencoded({ extended: true}));


//connect frontend folder
app.use(express.static(__dirname));


//api route
app.get("/api/message",(req,res) => {
  res.json({
message: "hellow! Welcometo my node js server."});
});

//post api
app.post("/api/user",(req,res)=>{
  const {name} = req.body || {};
 if(!name || !name.trim()){
 return
res.status(400).json({
  success:false,
   message: "Name is required"});
}
 res.json({
  success: true,
  message: `Welcome ${name}!`
 });
});

//start server
app.listen(PORT, "0.0.0.0",()=>{
  console.log('server running on port ${PORT}')

});
