import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
    sender: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        require: true
    },
    receiver: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        require: true
    },
    text: String,
    fileurl: String
}, { timestamps: true }
);

export default mongoose.model("Message", messageSchema);