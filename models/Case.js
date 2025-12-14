import mongoose from "mongoose";

const caseSchema = new mongoose.Schema({
  customer_id: String,
  assigned_to: String,
  priority: String,
  status: String,
  created_at: Date
});

export default mongoose.model("Case", caseSchema);
