import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom"; 
import axios from "axios";

const EditFeedback = () => {
    const { state } = useLocation(); 
    const feedbackData = state?.feedback;  // Get the feedback object from state
    const updateFeedbackList = state?.updateFeedbackList;  // Get the update function
    const navigate = useNavigate();

    const [feedback, setFeedback] = useState({
        name: "",
        email: "",
        experience: 1,
        vehicleQuality: "",
        service: "",
        satisfaction: "",
        improvement: "",
    });

    useEffect(() => {
        if (feedbackData) {
            setFeedback(feedbackData); // Set the feedback data if available
        } else {
            console.error("No feedback data found");
        }
    }, [feedbackData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFeedback({
            ...feedback,
            [name]: value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!feedback._id) {
            console.error("No feedback ID available!");
            return;
        }
        try {
            // Update the URL to match the backend route
            const response = await axios.put(`http://localhost:5000/api/updatefeedback/${feedback._id}`, feedback);
            
            // If the updateFeedbackList function is passed from AdminPage, update the feedback list
            if (updateFeedbackList) {
                updateFeedbackList(response.data); // Update feedback in AdminPage
            }

            navigate("/Admin"); // Redirect to AdminPage after update
        } catch (error) {
            console.error("Error updating feedback:", error);
        }
    };

    return (
        <div className="max-w-3xl mx-auto p-8 border border-gray-300 rounded-lg shadow-lg">
            <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">Edit Feedback</h1>

            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block text-lg font-semibold text-gray-800">Name</label>
                    <input
                        type="text"
                        name="name"
                        value={feedback.name}
                        onChange={handleChange}
                        className="w-full p-3 border border-blue-500 rounded-xl focus:ring-2 focus:ring-blue-600"
                        required
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-lg font-semibold text-gray-800">Email</label>
                    <input
                        type="email"
                        name="email"
                        value={feedback.email}
                        onChange={handleChange}
                        className="w-full p-3 border border-blue-500 rounded-xl focus:ring-2 focus:ring-blue-600"
                        required
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-lg font-semibold text-gray-800">Experience (1-5)</label>
                    <input
                        type="number"
                        name="experience"
                        value={feedback.experience}
                        onChange={handleChange}
                        className="w-full p-3 border border-blue-500 rounded-xl focus:ring-2 focus:ring-blue-600"
                        min="1"
                        max="5"
                        required
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-lg font-semibold text-gray-800">Vehicle Quality</label>
                    <input
                        type="text"
                        name="vehicleQuality"
                        value={feedback.vehicleQuality}
                        onChange={handleChange}
                        className="w-full p-3 border border-blue-500 rounded-xl focus:ring-2 focus:ring-blue-600"
                        required
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-lg font-semibold text-gray-800">Service</label>
                    <input
                        type="text"
                        name="service"
                        value={feedback.service}
                        onChange={handleChange}
                        className="w-full p-3 border border-blue-500 rounded-xl focus:ring-2 focus:ring-blue-600"
                        required
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-lg font-semibold text-gray-800">Satisfaction</label>
                    <input
                        type="text"
                        name="satisfaction"
                        value={feedback.satisfaction}
                        onChange={handleChange}
                        className="w-full p-3 border border-blue-500 rounded-xl focus:ring-2 focus:ring-blue-600"
                        required
                    />
                </div>

                <div className="mb-4">
                    <label className="block text-lg font-semibold text-gray-800">Improvement Suggestions</label>
                    <input
                        type="text"
                        name="improvement"
                        value={feedback.improvement}
                        onChange={handleChange}
                        className="w-full p-3 border border-blue-500 rounded-xl focus:ring-2 focus:ring-blue-600"
                        required
                    />
                </div>

                <div className="flex justify-center">
                    <button
                        type="submit"
                        className="bg-blue-500 text-white px-6 py-3 rounded-xl hover:bg-blue-600 transition"
                    >
                        Save Changes
                    </button>
                </div>
            </form>
        </div>
    );
};

export default EditFeedback;
