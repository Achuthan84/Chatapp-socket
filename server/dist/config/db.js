import mongoose from 'mongoose';
const connectdb = async () => {
    const uri = process.env.MONGODB_URL;
    if (!uri) {
        throw new Error("MONGO_URL is not defined in .env");
    }
    try {
        await mongoose.connect(uri);
        console.log("MONGODB IS CONNECTED");
    }
    catch (err) {
        console.error(err);
        process.exit(1);
    }
};
export default connectdb;
