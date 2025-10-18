import express from 'express';
import { addBook, deleteBookById, getBookById, getBooks, loginUser, registerUser, updateBookById } from '../controllers/user.controller';
import { authMiddleware } from '../middleware/auth';
import rateLimit from 'express-rate-limit';

// 🔐 STRICT Rate Limiter for Login/Register
// Only 5 attempts every 15 minutes
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 5, // Only 5 login/register attempts
    message: '🚫 Too many login attempts! Please try again after 15 minutes.',
    standardHeaders: true,
    legacyHeaders: false,
});

const router = express.Router();


router.post("/register", authLimiter, registerUser); // 🔐 Protected
// /user/register
router.post("/login", authLimiter, loginUser) // 🔐 Protected
// /user/login

router.post("/addbook",authMiddleware,addBook)
// /user/addbook
router.get("/getbooks",authMiddleware,getBooks)
// /user/getbooks
router.get("/getbook/:id",authMiddleware,getBookById )
// /user/getbook/:id
router.put("/updatebook/:id",authMiddleware,updateBookById)
// /user/updatebook/:id
router.delete("/deletebook/:id",authMiddleware,deleteBookById)
// /user/deletebook/:id

export default router;