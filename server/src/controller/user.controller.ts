import { Response, Request } from "express";
import User from "../model/user.js";

interface AuthRequest extends Request {
    user?: {
        id: string
    }
}
export const getMe = async (req: AuthRequest, res: Response) => {
    const user = await User.findById(req.user?.id).select("-password");
    res.json(user);
}
export const searchUser = async (req: Request, res: Response) => {
    const query = req.query.q as string;
    if (!query) return res.json([])
    const users = await User.findOne({
        username: { $regex: query, $option: "i" }
    }).select("-password");
    res.json(users);
}