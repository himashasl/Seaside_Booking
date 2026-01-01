import { useState, useEffect } from "react";
import axios from "axios";

const Feedback = () => {
    const [formData, setFormData] = useState({ 
        name: "",
        email: "",
        experience: "",
        vehicleQuality: "",
        service: "",
        satisfaction: "",
        improvement: ""
    });
    
    const [errors, setErrors] = useState({});
    const [feedbackList, setFeedbackList] = useState([]);

    useEffect(() => {
        const fetchFeedbacks = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/feedbacks');
                setFeedbackList(response.data);
            } catch (error) {
                console.error("Error fetching feedbacks:", error);
            }
        };
        fetchFeedbacks();
    }, []);

    const validate = () => {
        let newErrors = {};
        if (!formData.name.trim()) {
            newErrors.name = "Name is required.";
        } else if (!/^[a-zA-Z ]+$/.test(formData.name)) {
            newErrors.name = "Name can only contain letters and spaces.";
        }
        if (!formData.email.trim()) {
            newErrors.email = "Email is required.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Invalid email format.";
        }
        if (!formData.experience) newErrors.experience = "Please rate your experience.";
        if (!formData.vehicleQuality.trim()) newErrors.vehicleQuality = "Please provide comments on activities.";
        if (!formData.service.trim()) newErrors.service = "Please provide comments on service.";
        if (!formData.satisfaction.trim()) newErrors.satisfaction = "Please provide overall satisfaction feedback.";
        if (!formData.improvement.trim()) newErrors.improvement = "Please provide suggestions for improvement.";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        const formDataToSubmit = {
            ...formData,
            experience: Number(formData.experience),
        };

        try {
            const response = await axios.post('http://localhost:5000/api/feedback', formDataToSubmit);
            console.log("Feedback submitted:", response.data);
            setFeedbackList([...feedbackList, response.data]);
            setFormData({
                name: "",
                email: "",
                experience: "",
                vehicleQuality: "",
                service: "",
                satisfaction: "",
                improvement: ""
            });
            setErrors({});
        } catch (error) {
            console.error("Error submitting feedback:", error);
        }
    };

    return (
        <div
            className="bg-cover bg-center bg-fixed min-h-screen p-16"
            style={{
                backgroundImage: `url('https://res.klook.com/images/fl_lossy.progressive,q_65/c_fill,w_1200,h_630/w_80,x_15,y_15,g_south_west,l_Klook_water_br_trans_yhcmh3/activities/gexl8q3mpcscovgroczo/Whale%20and%20Dolphin%20Watching%20in%20Mirissa%2C%20Sri%20Lanka.jpg')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundAttachment: "fixed",
            }}
        >
            <div className="container mx-auto max-w-4xl bg-white bg-opacity-80 backdrop-blur-sm p-8 rounded-3xl shadow-lg z-10">
                <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">Customer Review</h1>
                <form onSubmit={handleSubmit} className="space-y-6">
                    {Object.entries(formData).map(([key, value]) => (
                        <div key={key}>
                            <label className="block text-lg text-gray-800 font-semibold">
                                {key.replace(/([A-Z])/g, " $1").replace(/^./, str => str.toUpperCase())}
                            </label>
                            {key === "experience" ? (
                                <select 
                                    name={key} 
                                    value={value} 
                                    onChange={handleChange} 
                                    required 
                                    className="w-full p-4 border border-blue-500 rounded-xl text-gray-800 mb-3 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                                >
                                    <option value="" disabled>Select your experience</option>
                                    {[1, 2, 3, 4, 5].map(num => (
                                        <option key={num} value={num}>{num} - {['Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][num - 1]}</option>
                                    ))}
                                </select>
                            ) : (
                                <input 
                                    type={key === "email" ? "email" : "text"} 
                                    name={key} 
                                    value={value} 
                                    onChange={handleChange} 
                                    required 
                                    placeholder={`Enter your ${key}`} 
                                    className="w-full p-4 border border-blue-500 rounded-xl text-gray-800 mb-3 focus:ring-2 focus:ring-blue-600 focus:outline-none"
                                />
                            )}
                            {errors[key] && <p className="text-red-500 text-sm">{errors[key]}</p>}
                        </div>
                    ))}
                    <button type="submit" className="w-full bg-blue-500 text-white p-3 rounded-xl text-lg font-semibold hover:bg-blue-600 transition duration-200 transform hover:scale-105">
                        Submit Feedback
                    </button>
                </form>
            </div>

            {/* Display feedbacks */}
            <div className="mt-8 container mx-auto max-w-4xl">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">What Our Users Are Saying:</h2>
                {feedbackList.length > 0 ? (
                    feedbackList.map((feedback, index) => (
                        <div key={index} className="bg-gray-100 p-4 my-4 rounded-xl hover:bg-blue-200 transition">
                            <p><strong className="text-blue-600">Name:</strong> {feedback.name}</p>
                            <p><strong className="text-blue-600">Email:</strong> {feedback.email}</p>
                            <p><strong className="text-blue-600">Experience:</strong> {feedback.experience} - {['Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][feedback.experience - 1]}</p>
                            <p><strong className="text-blue-600">Vehicle Quality:</strong> {feedback.vehicleQuality}</p>
                            <p><strong className="text-blue-600">Service:</strong> {feedback.service}</p>
                            <p><strong className="text-blue-600">Satisfaction:</strong> {feedback.satisfaction}</p>
                            <p><strong className="text-blue-600">Improvement:</strong> {feedback.improvement}</p>
                        </div>
                    ))
                ) : (
                    <p className="text-gray-600">No feedback available yet.</p>
                )}
            </div>
        </div>
    );
};

export default Feedback;
