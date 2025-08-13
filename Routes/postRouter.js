const express = require('express');
const router = express.Router();
const Post = require('../Models/post');

router.get("/post",async(req,res)=>{
    const {Name } = req.query;
    const posts = await Post.find({CreatedBy:Name});
    console.log(posts);
    res.json(posts);
})
router.get("/posts",async(req,res)=>{
    const posts = await Post.find();
    res.json(posts);
})
router.post("/newPost",async(req,res)=>{
    console.log(req.body);
    const newPost = new Post(req.body);
    await newPost.save();
    res.send("New Post created",newPost);
})

router.put("/post/:id",async(req,res)=>{
    const {userID} = req.query;
    const {id} = req.params;
    const post = await Post.findById(id);
    if(!post){
        return res.json({message:"Post not found"});
    }
    if(post.CreatedBy.toString()!=userID){
        return res.json({message:"You are not authorized to edit this post"});
    }
    const updatedPost = await Post.findByIdAndUpdate(id,req.body);
    res.send("Post updated successfully");
})

router.delete("/deletePost/:id",async(req,res)=>{
    const {id} = req.params;
    const {userID} = req.query;
    const post = Post.findById(id);
    if(!post){
        return res.json({message:"Post not exisit"});
    }
        if(post.CreatedBy.toString()!=userID){
        return res.json({message:"You are not authorized to delete this post"});
    }
    await Post.findByIdAndDelete(id);
    res.send("Deleted successfully");
})

module.exports = router

