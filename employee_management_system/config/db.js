import mongoose from 'mongoose'

const connectDB = async () => {
    try {
        await mongoose.connect('mongodb://127.0.0.1:270127');
        console.log("Database Connected Successfully !");
    } catch (error) {
        console.log("Error Connecting to Database", error);
    }
}

export default connectDB;