import Booking from "../models/Booking.js";
import User from "../models/User.js";

export const createBooking = async (req, res) => {
    try {
        console.log("Received Data:", req.body);

        const { userId, date, packageName, paymentMethod, totalPrice, numPeople } = req.body;

        if (!userId || !date || !packageName || !paymentMethod || !totalPrice || !numPeople) {
            return res.status(400).json({ message: "Missing required fields", received: req.body });
        }

        const existingUser = await User.findById(userId);
        if (!existingUser) {
            return res.status(400).json({ message: "User Not Found" });
        }

        const newBooking = new Booking({
            user: userId,
            date,
            packageName,
            paymentMethod,
            totalPrice,
            numPeople
        });

        const savedBooking = await newBooking.save();

        // ✅ Fix: Ensure bookings is always an array
        if (!Array.isArray(existingUser.bookings)) {
            existingUser.bookings = [];
        }
        existingUser.bookings.push(savedBooking._id);

        await existingUser.save();

        return res.status(201).json({ message: "Booking Created Successfully", booking: savedBooking });

    } catch (error) {
        console.error("Booking Error:", error);
        return res.status(500).json({ message: "Server Error", error: error.message });
    }
};

export const getUserBooking = async (req, res) => {
    try {
        const { userId } = req.params;
        const user = await User.findById(userId).populate('bookings');

        if (!user) {
            return res.status(404).json({ message: "User Not Found" });
        }

        return res.status(200).json({ message: "Booked Adventures are", data: user.bookings });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Error in Getting Bookings", error: error.message });
    }
};

export const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find();

        if (!bookings || bookings.length === 0) {
            return res.status(404).json({ message: "No Bookings Found" });
        }

        return res.status(200).json({ message: "All Bookings are", data: bookings });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Error in Getting Bookings", error: error.message });
    }
};

export const cancelBooking = async (req, res) => {
    try {
        const { bookingId } = req.params;

        const booking = await Booking.findById(bookingId);
        if (!booking) {
            return res.status(404).json({ message: "Booking not found" });
        }

        await Booking.findByIdAndDelete(bookingId);

        // ✅ Fix filter function
        const user = await User.findById(booking.user);
        if (user) {
            if (!Array.isArray(user.bookings)) {
                user.bookings = [];
            }
            user.bookings = user.bookings.filter(
                (id) => id.toString() !== bookingId
            );
            await user.save();
        }

        return res.status(200).json({ message: "Booking canceled successfully." });
    } catch (error) {
        console.error("Error canceling booking:", error);
        return res.status(500).json({ message: "Error canceling the booking", error: error.message });
    }
};

export const updateBooking = async (req, res) => {
    try {
        const { bookingId } = req.params;
        const { date, totalPrice, packageName, numPeople } = req.body;

        const booking = await Booking.findById(bookingId);
        if (!booking) {
            return res.status(404).json({ message: "Booking not found" });
        }

        // ✅ Optional: Validate before updating
        if (date) booking.date = date;
        if (totalPrice) booking.totalPrice = totalPrice;
        if (packageName) booking.packageName = packageName;
        if (numPeople) booking.numPeople = numPeople;

        const updatedBooking = await booking.save();

        return res.status(200).json({ message: "Booking updated successfully", booking: updatedBooking });
    } catch (error) {
        console.error("Error updating booking:", error);
        return res.status(500).json({ message: "Error updating the booking", error: error.message });
    }
};
