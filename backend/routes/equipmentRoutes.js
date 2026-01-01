import express from "express";
import { createEquipment, getAllEquipment, updateEquipment, deleteEquipment, searchEquipment } from "../controllers/equipmentController.js";
import { getSingleEquipment } from "../controllers/equipmentController.js";

const equipmentRouter = express.Router();

equipmentRouter.post('/add', createEquipment);
equipmentRouter.get('/all', getAllEquipment);
equipmentRouter.put('/update/:id', updateEquipment);
equipmentRouter.delete('/delete/:id', deleteEquipment);
equipmentRouter.get('/search', searchEquipment);
equipmentRouter.get("/:id", getSingleEquipment);

export default equipmentRouter;
