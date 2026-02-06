import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

interface Jwtpayload {
    id: string
}
export const Protect = async (req: Request & { user?: Jwtpayload }, res: Response, next: NextFunction) => {

    const authHeader = req.headers.authorization;
    if (!authHeader || authHeader.startsWith("bearer ")) {
        return res.status(401).json({ msg: "Not authorized" })
    }

    const token = authHeader.split(" ")[1]

    try {
        const decoded = jwt.verify(
            token,
            process.env.SECRET_TOKEN as string  
        ) as Jwtpayload;
        req.user = decoded
        next();
    } catch {
        res.status(401).json({ message: "Token invalid" });
    }
}