import mongoose, { mongo } from "mongoose";

const userSchema = new mongoose.Schema({
    username:{
        type:String,

    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true,
    }
})

const bookSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
    },
    description:{
        type:String,
    },
    authorName:{
        type:String,
        required:true,
    },
    publishedDate:{
        type:Date,
        required:true,
        default:Date.now
    },

})

export const Book = mongoose.model("Book",bookSchema);


export const User = mongoose.model("User",userSchema);