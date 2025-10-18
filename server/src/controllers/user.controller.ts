import joi from 'joi';
import { User } from '../model/user.model';
import { Request,Response } from 'express';
import bcrypt from "bcrypt";
import jwt from 'jsonwebtoken'
import { Book } from '../model/user.model';

const userSchema = joi.object({
    username: joi.string().min(3).max(30).required().messages({
        'string.base': 'Username must be a string',
        'string.empty': 'Username cannot be empty',
        'string.min': 'Username must be between 3 to 30 characters',
        'string.max': 'Username must be between 3 to 30 characters',
        'any.required': 'Username is required'
    }),
    email: joi.string().email().required().messages({
        'string.base': 'Email must be a string',
        'string.empty': 'Email cannot be empty',
        'string.email': 'Please provide a valid email address',
        'any.required': 'Email is required'
    }),
    password: joi.string().min(6).pattern(/[a-zA-Z0-9]{6,30}/).required().messages({
        'string.base': 'Password must be a string',
        'string.empty': 'Password cannot be empty',
        'string.min': 'Password must be alphanumeric and between 6 to 30 characters',
        'string.pattern.base': 'Password must be alphanumeric and between 6 to 30 characters',
        'any.required': 'Password is required'
    })
})

const loginSchema = joi.object({
    email: joi.string().email().required().messages({
        'string.base': 'Email must be a string',
        'string.empty': 'Email cannot be empty',
        'string.email': 'Please provide a valid email address',
        'any.required': 'Email is required'
    }),
    password: joi.string().min(6).pattern(/[a-zA-Z0-9]{6,30}/).required().messages({
        'string.base': 'Password must be a string',
        'string.empty': 'Password cannot be empty',
        'string.min': 'Password must be alphanumeric and between 6 to 30 characters',
        'string.pattern.base': 'Password must be alphanumeric and between 6 to 30 characters',
        'any.required': 'Password is required'
    })
})

export const registerUser = async (req:Request,res:Response)=>{
    try {
        const {error,value}=userSchema.validate(req.body);
        if(error){
            return res.status(400).json({
                message:error.details[0].message,
                success:false
            })
        }

        const existingUser = await User.findOne({
            email:value.email
        })

        if(existingUser){
            return res.status(400).json({
                message:"User with this email already exists",
                success:false
            })
        }

        const passwordHashed = await bcrypt.hash(value.password,10);
    const newUser = new User({
        username:value.username,
        email:value.email,
        password:passwordHashed
    })

    await newUser.save();
    return res.status(201).json({
        message:"User registered successfully",
        success:true,
        user:newUser
    })
        
        
        
    } catch (error) {
        return res.status(500).json({
            message:"Internal Server Error",
            error:error
        })
    }
}


export const loginUser = async (req:Request,res:Response)=>{
    try {
        const {error,value}= loginSchema.validate(req.body);
        if(error){
            return res.status(400).json({
                message:error.details[0].message,
                success:false
            })
        }

        const existingUser = await User.findOne({
            email:value.email
        })
        if(!existingUser){
            return res.status(400).json({
                message:"User with this email does not exist",
                success:false
            })
        }
        const isPasswordMatch = await bcrypt.compare(value.password,existingUser.password);
        if(!isPasswordMatch){
            return res.status(400).json({
                message:"Invalid password",
                success:false
            })
        }
       const token = jwt.sign ({
        userId:existingUser._id,  // Changed from 'id' to 'userId'
        email:existingUser.email,
        username:existingUser.username  // Fixed typo: 'userSchema' -> 'username'
       },process.env.JWT_SECRET as string,{
        expiresIn:"1h"
       })

    res.cookie("token",token,{
        httpOnly:true,
        sameSite:"lax",
        maxAge:60*60*1000,
        secure:process.env.NODE_ENV ==="production"
    })

    return res.status(200).json({
        message:"User logged in successfully",
        success:true,
        user:existingUser,
        token:token
    })

    } catch (error) {
        return res.status(500).json({
            message:"Internal Server Error",
            error:error
        })
    }
}

const bookSchema = joi.object({
    title: joi.string().min(1).max(100).required().messages({
        'string.base': 'Title must be a string',
        'string.empty': 'Title cannot be empty',
        'string.min': 'Title must be between 1 to 100 characters',
        'string.max': 'Title must be between 1 to 100 characters',
        'any.required': 'Title is required'
    }),
    description: joi.string().max(500).optional().allow('').messages({
        'string.base': 'Description must be a string',
        'string.max': 'Description can be up to 500 characters'
    }),
    authorName: joi.string().min(3).max(50).required().messages({
        'string.base': 'Author name must be a string',
        'string.empty': 'Author name cannot be empty',
        'string.min': 'Author name must be between 3 to 50 characters',
        'string.max': 'Author name must be between 3 to 50 characters',
        'any.required': 'Author name is required'
    }),
    publishedDate: joi.date().required().messages({
        'date.base': 'Published date must be a valid date',
        'any.required': 'Published date is required'
    })
})

export const addBook = async(req:Request,res:Response)=>{
    try {
        const {error,value}=bookSchema.validate(req.body);
        if(error){
            return res.status(400).json({
                message:error.details[0].message,
                success:false
            })
        }

        const newBook = new Book({
            title:value.title,
            description:value.description,
            authorName:value.authorName,
            publishedDate:value.publishedDate
        })
        await newBook.save();
        return res.status(201).json({
            message:"Book added successfully",
            success:true,
            book:newBook
        })
        
    } catch (error) {
        return res.status(500).json({
            message:"Internal Server Error",
            error:error
        })
    }
}

export const getBooks = async(req:Request,res:Response)=>{
    try {
        const books = await Book.find();
        return res.status(200).json({
            message:"Books fetched successfully",

            success:true,
            books:books
        })
    } catch (error) {
        return res.status(500).json({
            message:"Internal Server Error",
            error:error
        })
    }
}
export const getBookById = async(req:Request,res:Response)=>{
    try {
        const bookId = req.params.id;
        const book = await Book.findById(bookId);
        if(!book){
            return res.status(404).json({
                message:"Book not found",   
                success:false
            })
        }
        return res.status(200).json({
            message:"Book fetched successfully",
            success:true,
            book:book
        })
    }

        catch (error) {
        return res.status(500).json({
            message:"Internal Server Error",
            error:error
        })
    }
}

export const deleteBookById = async(req:Request,res:Response)=>{
    try {
        const bookId = req.params.id;
        const deletedBook = await Book.findByIdAndDelete(bookId);
        if(!deletedBook){
            return res.status(404).json({
                message:"Book not found",
                success:false
            })
        }
        return res.status(200).json({
            message:"Book deleted successfully",
            success:true,
            book:deletedBook
        })
    } catch (error) {
        return res.status(500).json({
            message:"Internal Server Error",
            error:error
        })
    }
}

export const updateBookById = async(req:Request,res:Response)=>{
    try {
        const bookId = req.params.id;
        const {error,value}=bookSchema.validate(req.body);
        if(error){
            return res.status(400).json({
                message:error.details[0].message,
                success:false
            })
        }

        const updatedBook = await Book.findByIdAndUpdate(bookId,value,{new:true});
        if(!updatedBook){
            return res.status(404).json({
                message:"Book not found",
                success:false
            })
        }
        return res.status(200).json({
            message:"Book updated successfully",
            success:true,
            book:updatedBook
        })
    } catch (error) {
        return res.status(500).json({
            message:"Internal Server Error",
            error:error
        })
    }
}