import mongoose from 'mongoose';

const connectdb = async ():Promise<void> => {
  const uri = process.env.MONGODB_URL as string;

  if (!uri) {
    throw new Error("MONGO_URL is not defined in .env");
  }

  try {
    await mongoose.connect(uri);
    console.log("MONGODB IS CONNECTED" as string);
  } catch (err) {
    console.error(err as string);
    process.exit(1 as number) as number
  }
};

export default connectdb;
