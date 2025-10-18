import { Request,Response,NextFunction } from "express"
import jwt from "jsonwebtoken";
import { User } from "../model/user.model";

declare global {
    namespace Express {
        interface Request {
            user?: any;
        }
    }
}

export const authMiddleware = async (req:Request,res:Response,next:NextFunction)=>{
    try {
        const token = req.cookies?.token;
        if(!token){
            return res.status(401).json({
                message:"Unauthorized: No token provided",
                success:false
            })
        }

        const decoded = jwt.verify(token,process.env.JWT_SECRET as string) as {userId:string};
        const userInfo = await User.findById(decoded.userId);
        if(!userInfo){
            return res.status(401).json({
                message:"Unauthorized: Invalid token",
                success:false
            })
        }
      req.user = userInfo;
        next();
    } catch (error) {
        return res.status(500).json({
            message:"Internal Server Error",
            error:(error as Error).message || error
        })
    }
}