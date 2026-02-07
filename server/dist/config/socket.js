const onlineUsers = {};
export const setupSocket = (io) => {
    io.on("connection", (socket) => {
        socket.on("join", (userId) => {
            onlineUsers[userId] = socket.id;
            socket.join(userId); // Join a room named after the userId
            io.emit("online-users", Object.keys(onlineUsers));
        });
        socket.on("send-message", (data) => {
            const receiverSocket = onlineUsers[data.receiver];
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
