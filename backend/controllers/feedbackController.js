import Feedback from '../models/feedbackModel.js';

export const submitFeedback = async (req, res) => {
    const { name, email, experience, vehicleQuality, service, satisfaction, improvement } = req.body;
    try {
        const newFeedback = new Feedback({ name, email, experience, vehicleQuality, service, satisfaction, improvement });
        await newFeedback.save();
        res.status(201).json(newFeedback);
    } catch (error) {
        res.status(400).json({ message: 'Error submitting feedback', error });
    }
};

export const getFeedbacks = async (req, res) => {
    try {
        const feedbacks = await Feedback.find();
        res.status(200).json(feedbacks);
    } catch (error) {
        res.status(400).json({ message: 'Error fetching feedbacks', error });
    }
};

export const updateFeedback = async (req, res) => {
    const { id } = req.params;
    const { name, email, experience, vehicleQuality, service, satisfaction, improvement } = req.body;
    try {
        const updatedFeedback = await Feedback.findByIdAndUpdate(id, { name, email, experience, vehicleQuality, service, satisfaction, improvement }, { new: true });
        if (!updatedFeedback) {
            return res.status(404).json({ message: 'Feedback not found' });
        }
        res.status(200).json(updatedFeedback);
    } catch (error) {
        res.status(400).json({ message: 'Error updating feedback', error });
    }
};

export const deleteFeedback = async (req, res) => {
    const { id } = req.params;
    try {
        const deletedFeedback = await Feedback.findByIdAndDelete(id);
        if (!deletedFeedback) {
            return res.status(404).json({ message: 'Feedback not found' });
        }
        res.status(200).json({ message: 'Feedback deleted successfully' });
    } catch (error) {
        res.status(400).json({ message: 'Error deleting feedback', error });
    }
};
