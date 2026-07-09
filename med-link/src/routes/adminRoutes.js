import express from 'express';
import { getUnverifiedPharmacies, verifyPharmacy } from '../controllers/adminController.js';
import { protect, authorize } from '../middlewares/authMiddleware.js';

const router = express.Router();


router.use(protect);
router.use(authorize('admin'));


router.get('/pharmacies/unverified', getUnverifiedPharmacies);
router.put('/pharmacies/:id/verify', verifyPharmacy);

export default router;