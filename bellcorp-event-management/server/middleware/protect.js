import jwt from "jsonwebtoken";
import User from "../models/User.js";
export default async function protect(req, res, next){
    const (!token)return res.status(401).json({msg."No token"});
    const decoded=jwt.verify(token, process.env.JWT_SECERET);
    req.user=await User.findBtId(decoded.id);
next();
}