import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, index: true, trim: true, lowercase: true },
    hash:  { type: String, required: true },
    name:  { type: String, default: "" },
    colony:{ type: String, default: "Centro" },
    baselines: {
      water: { type: Number, default: 0 },
      power: { type: Number, default: 0 }
    }
  },
  { timestamps: true }
);

// Asegura índices (evita estados raros)
UserSchema.index({ email: 1 }, { unique: true });

export default mongoose.model("User", UserSchema);