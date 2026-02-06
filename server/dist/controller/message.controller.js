import Message from "../model/message.js";
export const sendMssage = async (req, res) => {
    const { receiverId, text, fileurl } = req.body;
    const message = await Message.create({
        sender: req.user?.id,
        receiver: receiverId,
        text,
        fileurl
    });
    res.status(201).json(message);
};
export const getMessage = async (req, res) => {
    const { userId } = req.params;
    const message = await Message.find({
        $or: [
            { sender: req.user?.id, receiver: userId },
            { sender: userId, receiver: req.user?.id },
        ]
    });
    res.status(201).json(message);
};
