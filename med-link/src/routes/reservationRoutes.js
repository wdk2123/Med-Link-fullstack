import express from 'express';
import { createReservation, getPharmacyReservations } from '../controllers/reservationController.js'; 
import { protect, authorize } from '../middlewares/authMiddleware.js';

const router = express.Router();


router.post('/', protect, authorize('user'), createReservation);


router.get('/', protect, authorize('pharmacist'), getPharmacyReservations); 

export default router;