const mongoose = require('mongoose');

const postSchema = new mongoose.Schema({
    Title:{
        type:String
    },
    content:{
        type:String,
    },
    CreatedBy:{
        type:mongoose.Schema.Types.ObjectID,
        ref:"User"
    }
})

module.exports=mongoose.model("Post",postSchema);