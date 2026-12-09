import { NextFunction, Response, Request } from "express";
import jwt from "jsonwebtoken"

const authMiddleware = (req : Request, res: Response, next: NextFunction) => {

    const authToken = req.headers.authorization;
    
    // Apakah sudah login ?
    if(!authToken){
        res.status(401).json({
            message: "Unauthorized"
        })
    }

    const token = authToken?.split(" ")[1] || "";

    // TODO : Check if auth token is valid        
    try{
        const result = jwt.verify(token, "SECRETKEYRAHASIABANGETNIH");
    } catch(error){
        res.status(401).json({
            message: "Unauthorized"
        })
    }

    next();
}

export default authMiddleware;