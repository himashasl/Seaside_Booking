import mongoose from "mongoose";

const equipmentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    type: { type: String, required: true }, // e.g., Boat, Oxygen Tank, Fins
    condition: { type: String, enum: ["Good", "Needs Repair", "Broken"], default: "Good" },
    availability: { type: Boolean, default: true },
    purchaseDate: { type: Date, required: true },
    expiryDate: { type: Date, required: true },
}, { timestamps: true });

const Equipment = mongoose.model("Equipment", equipmentSchema);

export default Equipment;
