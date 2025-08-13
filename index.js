require('dotenv').config()
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');




const cors = require('cors');

const authRouter = require('./Routes/authRouter');
const postRouter = require('./Routes/postRouter');
app.use(cookieParser());

app.use(cors()); // Accept request from client side Allow all origins 
mongoose.connect(`${process.env.MONGOURL}`)
  .then(() => console.log('Connected!'));


app.use(express.json());
app.use("/",authRouter,postRouter);


app.get("/set-cookie",(req,res)=>{
  res.cookie("username","LoveMaluja");
  res.send("Cookie sent");
})


app.listen(3000,()=>{
    console.log("App is listening to port 3000");
})