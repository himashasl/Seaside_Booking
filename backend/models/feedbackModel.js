import mongoose from 'mongoose';

const feedbackSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true },
    experience: { type: Number, required: true, min: 1, max: 5 },
    vehicleQuality: { type: String, required: true },
    service: { type: String, required: true },
    satisfaction: { type: String, required: true },
    improvement: { type: String, required: true },
}, { timestamps: true });

const Feedback = mongoose.model('Feedback', feedbackSchema);

export default Feedback;
