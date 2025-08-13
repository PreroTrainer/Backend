
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../Models/user');

exports.signUp=async(req,res)=>{
    const {email,password}= req.body;
    const userExisit = await User.findOne({email});
    if(userExisit){
         return res.json({message:"Email already exisit"});
    }
    const hashedPassword = await bcrypt.hash(password,10);
    console.log(hashedPassword);
    const newUser = new User({email,
        password:hashedPassword});
    await newUser.save();
    res.json({message:"User registered successfully"}); 
}
exports.login=async(req,res)=>{
    const {email,password}  = req.body;
    const user = await User.findOne({email});
    if(!user) {
        return res.json({message:"User not found"});
    }
    const isMatch = await bcrypt.compare(password,user.password);
    if(!isMatch){
        return res.json({message:"Password incorrect"});
    }
    const token = jwt.sign({id:user._id,email:user.email},`${process.env.JWTSECRET}`);
    res.json({message:"Login Success",token:token});
}