import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import axios from "axios";
import { jwtDecode } from "jwt-decode";

const BookingForm = () => {
    const [searchParams] = useSearchParams();
    const packageId = searchParams.get("packageId");

    const [packageName, setPackageName] = useState("");
    const [price, setPrice] = useState(0);
    const [date, setDate] = useState("");
    const [paymentMethod, setPaymentMethod] = useState("online");
    const [numPeople, setNumPeople] = useState("1"); // Store as string for better control
    const [totalPrice, setTotalPrice] = useState(0);
    const [message, setMessage] = useState("");
    const [userId, setUserId] = useState("");

    useEffect(() => {
        const token = localStorage.getItem("token"); 
        if (token) {
            try {
                const decoded = jwtDecode(token);
                setUserId(decoded.id);
            } catch (error) {
                console.error("Error decoding token:", error);
                setMessage("Invalid authentication. Please log in again.");
            }
        }
    }, []);

    useEffect(() => {
        if (packageId) {
            fetchPackageDetails(packageId);
        }
    }, [packageId]);

    const fetchPackageDetails = async (id) => {
        try {
            const response = await axios.get(`http://localhost:5000/api/packages/${id}`);
            if (response.data.data) {
                setPackageName(response.data.data.title);
                setPrice(response.data.data.price);
            }
        } catch (error) {
            console.error("Error fetching package details:", error);
            setMessage("Failed to load package details.");
        }
    };

    const calculateTotalPrice = () => {
        let calculatedPrice = price * (parseInt(numPeople) || 1);
        if (paymentMethod === "online") {
            calculatedPrice *= 0.9; // 10% discount
        }
        setTotalPrice(calculatedPrice);
    };

    useEffect(() => {
        calculateTotalPrice();
    }, [numPeople, paymentMethod, price]);

    // Positive number validation for number of people
    const handleNumPeopleChange = (e) => {
        const value = e.target.value;
        if (/^\d*$/.test(value)) { // Allow only digits
            setNumPeople(value);
        }
    };

    const handleBooking = async (e) => {
        e.preventDefault();
        setMessage("");

        if (!numPeople || parseInt(numPeople) <= 0) {
            setMessage("Number of people must be at least 1.");
            return;
        }

        try {
            const token = localStorage.getItem("token");
            if (!token) {
                setMessage("You need to be logged in to book an adventure.");
                return;
            }

            const bookingData = {
                userId,
                packageName,
                date,
                paymentMethod,
                totalPrice,
                numPeople: parseInt(numPeople),
            };

            const response = await axios.post(
                "http://localhost:5000/api/bookings/",
                bookingData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            setMessage(response.data.message || "Booking successful!");
        } catch (error) {
            console.error(error);
            setMessage(error.response?.data?.message || "Booking failed.");
        }
    };

    const today = new Date().toISOString().split("T")[0];

    return (
        <div className="min-h-screen bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 flex justify-center items-center">
            <div className="p-6 max-w-md mx-auto bg-white shadow-lg rounded-3xl border-4 border-blue-300 transition-all transform hover:scale-105 duration-300 ease-in-out">
                <h2 className="text-2xl font-bold text-center mb-6 text-blue-600">Book an Adventure</h2>
                <form onSubmit={handleBooking} className="space-y-4">
                    {/* Package Name (Read-only) */}
                    <input
                        type="text"
                        placeholder="Package Name"
                        value={packageName}
                        readOnly
                        className="w-full p-3 border border-blue-300 rounded-lg bg-gray-100"
                    />

                    {/* Date */}
                    <input
                        type="date"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                        className="w-full p-3 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition duration-300 ease-in-out"
                        required
                        min={today}
                    />

                    {/* Payment Method */}
                    <select
                        value={paymentMethod}
                        onChange={(e) => setPaymentMethod(e.target.value)}
                        className="w-full p-3 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition duration-300 ease-in-out"
                    >
                        <option value="online">Online Payment</option>
                        <option value="on-property">On-Property Payment</option>
                    </select>

                    {/* Number of People */}
                    <input
                        type="text"
                        value={numPeople}
                        onChange={handleNumPeopleChange}
                        className="w-full p-3 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition duration-300 ease-in-out"
                        placeholder="Number of People (positive only)"
                        required
                    />

                    {/* Total Price */}
                    <div className="flex justify-between items-center">
                        <p className="text-lg font-semibold">Total Price:</p>
                        <p className="text-lg font-bold text-blue-600">${totalPrice.toFixed(2)}</p>
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300 ease-in-out transform hover:scale-105"
                    >
                        Book Adventure
                    </button>
                </form>

                {/* Message */}
                {message && (
                    <p className={`mt-4 text-center ${message.includes("success") ? "text-green-500" : "text-red-500"}`}>
                        {message}
                    </p>
                )}
            </div>
        </div>
    );
};

export default BookingForm;
