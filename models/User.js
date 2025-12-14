import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: String,
  password_hash: String,
  role: String
});

export default mongoose.model("User", userSchema);
