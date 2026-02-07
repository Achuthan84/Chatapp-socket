import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

interface Jwtpayload {
    id: string
}
export const Protect = async (req: Request & { user?: Jwtpayload }, res: Response, next: NextFunction) => {

    const authHeader = req.headers.authorization;
    if (!authHeader || !/^Bearer\s+/i.test(String(authHeader))) {
        console.warn('[Auth] Missing or malformed Authorization header:', authHeader);
        return res.status(401).json({ msg: "Not authorized" });
    }

    const token = String(authHeader).split(/\s+/)[1];

    try {
        const decoded = jwt.verify(
            token,
            process.env.SECRET_TOKEN as string  
        ) as Jwtpayload;
        req.user = decoded;
        next();
    } catch (err) {
        console.warn('[Auth] Token verification failed:', err);
        res.status(401).json({ message: "Token invalid" });
    }
}