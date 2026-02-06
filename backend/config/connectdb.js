import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config({ path: "../.env" });

const connectDB = async () => {
  try {
    const connection = await mongoose.connect(process.env.MONGODBURI);
    console.log("MongoDB connected sucessfully\n");
  } catch (error) {
    console.log(`Connection failed ${error.message}`);
  }
};

export default connectDB;
