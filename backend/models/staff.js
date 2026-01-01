import mongoose from "mongoose";

const staffSchema = new mongoose.Schema({
    firstname: {
        type: String,
        required: [true, "First name is required"],
        trim: true,
        required:true
    },
    lastname: {
        type: String,
        required: [true, "Last name is required"],
        trim: true,
        required:true
    },
    role: {
        type: String,
        required: true,
        default: "Staff",
        enum: ["safeguard", "boatopearator", "divingguide", "admin", "manager"],
        required:true
    },
    leave: {
        type: String,
        required: [true, "Leave is required"],
        enum: ["sick", "casual", "annual", "unpaid"],
        required:true
    },
    salary: {
        type: Number,
        required: [true, "Salary is required"],
        min: [0, "Salary cannot be negative"],
        required:true
    }
}, { timestamps: true });

const Staff = mongoose.model("Staff", staffSchema);

export default Staff;