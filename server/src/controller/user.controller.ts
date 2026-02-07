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
    try {
        const q = (req.query.q as string) || "";

        const filter = q && q.trim().length > 0
            ? { username: { $regex: q, $options: "i" } }
            : {};

        const users = await User.find(filter).select("-password").limit(50);
        return res.json(Array.isArray(users) ? users : []);
    } catch (err) {
        console.error("searchUser error:", err);
        return res.status(500).json({ msg: "Search failed", error: String(err) });
    }
}