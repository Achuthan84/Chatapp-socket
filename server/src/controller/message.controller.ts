import { Request, Response } from "express";
import Message from "../model/message.js";

interface AuthRequest extends Request {
    user?: {
        id: string
    }
}
export const sendMssage = async (req: AuthRequest, res: Response) => {
    try {
        const { receiverId, text, fileurl } = req.body;

        const message = await Message.create({
            sender: req.user?.id,
            receiver: receiverId,
            text,
            fileurl: req.file ? `/uploads/${req.file.filename}` : undefined
        })
        res.status(201).json(message);
    } catch {
        res.status(500).json({ message: "Message send failed" });
    }
}

export const getMessage = async (req: AuthRequest, res: Response) => {
    const { userId } = req.params;
    const message = await Message.find({
        $or: [
            { sender: req.user?.id, receiver: userId },
            { sender: userId, receiver: req.user?.id },

        ]
    })
    res.status(201).json(message);
}
