import mongoose from "mongoose";

export const connectDB = async ()=>{
    try {
        const connect = await mongoose.connect(process.env.MONGODB_URI as string);
        console.log(`MongoDB Connected: ${connect.connection.host}`);
        return connect;
        
    } catch (error) {
        console.error("Database connection error:", error);
    }
}