import mongoose from "mongoose";

const customerSchema = new mongoose.Schema({
  name: String,
  contact_info: String,
  status: String
});

export default mongoose.model("Customer", customerSchema);
