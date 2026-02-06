import { Server, Socket } from "socket.io";

const onlineUsers: Record<string, string> = {};

export const setupSocket = (io: Server) => {
    io.on("connection", (socket: Socket) => {

        socket.on("join", (userId: string) => {
            onlineUsers[userId] = socket.id;
            io.emit("online-users", Object.keys(onlineUsers));
        });

        socket.on("send-message", (data) => {
            const receiverSocket = onlineUsers[data.receiverId];
            if (receiverSocket) {
                io.to(receiverSocket).emit("receive-message", data);
            }
        });

        socket.on("disconnect", () => {
            for (const userId in onlineUsers) {
                if (onlineUsers[userId] === socket.id) {
                    delete onlineUsers[userId];
                    break;
                }
            }
            io.emit("online-users", Object.keys(onlineUsers));
        });

    });
};
