import mongoose from "mongoose";

export async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI as string);
        console.log("Kết nối tới MongoDB thành công!");
        return mongoose;
    } catch (error) {
        console.error("Lỗi kết nối tới MongoDB:", error);
    }
}

export async function disconnectDB() {
    await mongoose.connection.close();
}