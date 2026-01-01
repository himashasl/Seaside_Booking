import Equipment from '../models/Equipment.js';

// ✅ Add new equipment
export const createEquipment = async (req, res) => {
    try {
        const newEquipment = new Equipment(req.body);
        await newEquipment.save();
        res.status(201).json({ message: "Equipment added successfully", data: newEquipment });
    } catch (error) {
        res.status(500).json({ message: "Error adding equipment", error: error.message });
    }
};

// ✅ Get all equipment
export const getAllEquipment = async (req, res) => {
    try {
        const equipment = await Equipment.find();
        res.status(200).json({ message: "Equipment fetched successfully", data: equipment });
    } catch (error) {
        res.status(500).json({ message: "Error fetching equipment", error: error.message });
    }
};

// ✅ Get a single equipment by ID (For Edit form)
export const getSingleEquipment = async (req, res) => {
    try {
        const { id } = req.params;
        const equipment = await Equipment.findById(id);

        if (!equipment) {
            return res.status(404).json({ message: "Equipment not found" });
        }

        res.status(200).json({ message: "Equipment fetched successfully", data: equipment });
    } catch (error) {
        res.status(500).json({ message: "Error fetching single equipment", error: error.message });
    }
};

// ✅ Update equipment
export const updateEquipment = async (req, res) => {
    try {
        const updatedEquipment = await Equipment.findByIdAndUpdate(req.params.id, req.body, { new: true });

        if (!updatedEquipment) {
            return res.status(404).json({ message: "Equipment not found" });
        }

        res.status(200).json({ message: "Equipment updated successfully", data: updatedEquipment });
    } catch (error) {
        res.status(500).json({ message: "Error updating equipment", error: error.message });
    }
};

// ✅ Delete equipment
export const deleteEquipment = async (req, res) => {
    try {
        const deleted = await Equipment.findByIdAndDelete(req.params.id);

        if (!deleted) {
            return res.status(404).json({ message: "Equipment not found" });
        }

        res.status(200).json({ message: "Equipment deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting equipment", error: error.message });
    }
};

// ✅ Search equipment by name
export const searchEquipment = async (req, res) => {
    try {
        const { keyword } = req.query;
        const equipments = await Equipment.find({ name: { $regex: keyword, $options: 'i' } });

        res.status(200).json({ message: "Search results fetched successfully", data: equipments });
    } catch (error) {
        res.status(500).json({ message: "Error searching equipment", error: error.message });
    }
};
