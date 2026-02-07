import { Request, Response } from "express";
import Message from "../model/message.js";
import { Server } from "socket.io";

interface AuthRequest extends Request {
    user?: {
        id: string
    }
}
export const sendMssage = async (req: AuthRequest, res: Response) => {
    try {
        const { receiverId, text, fileurl } = req.body;
        const baseUrl = process.env.SERVER_URL || 'http://localhost:5000';
        
        const fileUrl = req.file ? `${baseUrl}/uploads/${req.file.filename}` : undefined;
        console.log("[sendMessage] Received:", { receiverId, text, filename: req.file?.filename, fileUrl });

        const message = await Message.create({
            sender: req.user?.id,
            receiver: receiverId,
            text,
            fileUrl
        })
        console.log("[sendMessage] Created message:", { _id: message._id, fileUrl: message.fileUrl, text: message.text });
        
        const populatedMessage = await message.populate('sender', 'username email') as any;
        res.status(201).json(populatedMessage);

        const io = (req.app as any).locals.io as Server;
        if (io) {
            io.to(receiverId).emit("receive-message", populatedMessage);
            console.log("[Socket] Emitted message to receiver:", receiverId, "from:", populatedMessage.sender?.username);
        }
    } catch (err) {
        console.error("sendMssage error:", err);
        res.status(500).json({ message: "Message send failed", error: String(err) });
    }
}

export const getMessage = async (req: AuthRequest, res: Response) => {
    const { userId } = req.params;
    const message = await Message.find({
        $or: [
            { sender: req.user?.id, receiver: userId },
            { sender: userId, receiver: req.user?.id },

        ]
    }).populate('sender', 'username email');
    res.status(201).json(message);
}
