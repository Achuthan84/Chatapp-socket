import Message from "../model/message.js";
export const sendMssage = async (req, res) => {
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
        });
        console.log("[sendMessage] Created message:", { _id: message._id, fileUrl: message.fileUrl, text: message.text });
        // Populate sender details and send response + emit
        const populatedMessage = await message.populate('sender', 'username email');
        res.status(201).json(populatedMessage);
        // Emit message to receiver in real-time via socket.io
        const io = req.app.locals.io;
        if (io) {
            io.to(receiverId).emit("receive-message", populatedMessage);
            console.log("[Socket] Emitted message to receiver:", receiverId, "from:", populatedMessage.sender?.username);
        }
    }
    catch (err) {
        console.error("sendMssage error:", err);
        res.status(500).json({ message: "Message send failed", error: String(err) });
    }
};
export const getMessage = async (req, res) => {
    const { userId } = req.params;
    const message = await Message.find({
        $or: [
            { sender: req.user?.id, receiver: userId },
            { sender: userId, receiver: req.user?.id },
        ]
    }).populate('sender', 'username email');
    res.status(201).json(message);
};
