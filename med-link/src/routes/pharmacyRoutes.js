import express  from "express";
import {createPharmacy} from "../controllers/pharmacyController.js";
import {protect, authorize} from '../middlewares/authMiddleware.js';


const router = express.Router();

router.post('/', protect,authorize('pharmacist'), createPharmacy);

export default router;