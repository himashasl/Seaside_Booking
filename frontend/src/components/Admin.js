import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";  
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const AdminPage = () => {
    // State variables for managing feedback data and search functionality
    const [feedbackList, setFeedbackList] = useState([]); // Stores all feedbacks
    const [filteredFeedbackList, setFilteredFeedbackList] = useState([]); // Stores filtered feedbacks
    const [searchTerm, setSearchTerm] = useState(""); // Stores search input
    const navigate = useNavigate();  // Hook for programmatic navigation

    // Fetch feedback data from the backend API when the component mounts
    useEffect(() => {
        const fetchFeedbacks = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/feedbacks');
                setFeedbackList(response.data);
                setFilteredFeedbackList(response.data); // Initially set filtered list to all feedbacks
            } catch (error) {
                console.error("Error fetching feedbacks:", error);
            }
        };
        fetchFeedbacks();
    }, []);

    // Filters feedback list based on search term
    useEffect(() => {
        if (searchTerm === "") {
            setFilteredFeedbackList(feedbackList);
        } else {
            const filteredList = feedbackList.filter((feedback) =>
                feedback.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                feedback.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                feedback.vehicleQuality.toLowerCase().includes(searchTerm.toLowerCase()) ||
                feedback.service.toLowerCase().includes(searchTerm.toLowerCase()) ||
                feedback.satisfaction.toLowerCase().includes(searchTerm.toLowerCase()) ||
                feedback.improvement.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setFilteredFeedbackList(filteredList);
        }
    }, [searchTerm, feedbackList]);

    // Function to handle deletion of feedback
    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/api/feedback/${id}`);
            // Update state after deleting feedback
            setFeedbackList(feedbackList.filter(feedback => feedback._id !== id));
            setFilteredFeedbackList(filteredFeedbackList.filter(feedback => feedback._id !== id));
        } catch (error) {
            console.error("Error deleting feedback:", error);
        }
    };

    // Navigate to edit page with selected feedback data
    const handleEdit = (feedback) => {
        navigate(`/editfeedback/${feedback._id}`, { state: { feedback } });
    };

    // Generate a PDF report containing feedback data
    const generatePDF = () => {
        const doc = new jsPDF();
        doc.text("Feedback Report", 20, 20);
        doc.setFontSize(12);

        // Table columns and rows
        const tableColumn = ["Name", "Email", "Experience", "Vehicle Quality", "Service", "Satisfaction", "Improvement"];
        const tableRows = filteredFeedbackList.map(feedback => [
            feedback.name,
            feedback.email,
            feedback.experience,
            feedback.vehicleQuality,
            feedback.service,
            feedback.satisfaction,
            feedback.improvement
        ]);

        // Generate table with autoTable plugin
        autoTable(doc, {
            head: [tableColumn],
            body: tableRows,
            startY: 30,
            theme: 'striped',
        });

        // Save the generated PDF
        doc.save("feedback_report.pdf");
    };

    return (
        <div className="min-h-screen bg-gradient-to-r from-blue-900 to-blue-600 py-10 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                {/* Header section with search and buttons */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                    <h2 className="text-3xl font-bold text-white">Manage Feedbacks</h2>
                    <div className="flex flex-wrap gap-3">
                        {/* Search input field */}
                        <input
                            type="text"
                            placeholder="Search Feedback"
                            className="px-4 py-2 rounded-lg border border-gray-300 bg-gray-100 text-gray-900"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        {/* Button to navigate to Add Feedback page */}
                        <button 
                            className="px-4 py-2 bg-blue-500 text-white font-semibold rounded-lg shadow-md hover:bg-blue-600 transition"
                            onClick={() => navigate('/add')}>
                            ➕ Add Feedback
                        </button>
                        {/* Button to generate PDF report */}
                        <button
                            onClick={generatePDF}
                            className="px-4 py-2 bg-gray-500 text-white font-semibold rounded-lg shadow-md hover:bg-gray-600 transition"
                        >
                            📄 Generate Report
                        </button>
                    </div>
                </div>

                {/* Feedback list display */}
                {filteredFeedbackList.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                        {filteredFeedbackList.map((feedback) => (
                            <div
                                key={feedback._id}
                                className="bg-white shadow-md rounded-lg p-6 hover:shadow-lg transition-shadow border border-gray-300 text-gray-900"
                            >
                                {/* Feedback details */}
                                <h3 className="text-xl font-semibold text-blue-600">{feedback.name}</h3>
                                <p className="mt-2 text-gray-600">{feedback.experience}</p>
                                <p className="mt-4 text-sm text-gray-700">
                                    Vehicle Quality: <span className="font-medium text-blue-500">{feedback.vehicleQuality}</span>
                                </p>
                                <p className="mt-1 text-sm text-gray-700">
                                    Service: <span className="font-medium text-green-500">{feedback.service}</span>
                                </p>
                                <p className="text-sm text-gray-700">
                                    Satisfaction: {feedback.satisfaction}
                                </p>
                                <p className="text-sm text-gray-700">
                                    Improvement: {feedback.improvement}
                                </p>

                                {/* Edit and Delete buttons */}
                                <div className="mt-4 flex justify-between">
                                    <button
                                        onClick={() => handleEdit(feedback)}
                                        className="px-4 py-2 text-sm font-semibold text-white bg-green-500 rounded-lg shadow-md hover:bg-green-600 transition"
                                    >
                                        ✏️ Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(feedback._id)}
                                        className="px-4 py-2 text-sm font-semibold text-white bg-red-500 rounded-lg shadow-md hover:bg-red-600 transition"
                                    >
                                        🗑️ Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    // Message when no feedback is found
                    <p className="text-center text-white text-lg mt-10">No feedback found</p>
                )}
            </div>
        </div>
    );
};

export default AdminPage;
