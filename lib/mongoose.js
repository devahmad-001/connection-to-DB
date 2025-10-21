import mongoose from "mongoose";

const connectionToDatabase = async () => {
  try {
    await mongoose.connect(process.env.MongoURL);
    console.log("connected to database");
  } catch (error) {
    console.log(error);
  }
};

export default connectionToDatabase;
