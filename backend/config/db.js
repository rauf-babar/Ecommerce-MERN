import mongoose from "mongoose";

const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("MONGODB Connected");
    }catch (err)
    {
        console.log("MONGODB Connection failed");
        throw err;        
    }
}
export default connectDB