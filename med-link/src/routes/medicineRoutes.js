import express from 'express';
import { addMedicine, getMedicines, updateMedicine, deleteMedicine } from '../controllers/medicineController.js'; 
import { protect, authorize } from '../middlewares/authMiddleware.js';

const router = express.Router();


router.get('/', getMedicines);


router.post('/', protect, authorize('pharmacist'), addMedicine);
router.put('/:id', protect, authorize('pharmacist'), updateMedicine);   
router.delete('/:id', protect, authorize('pharmacist'), deleteMedicine); 

export default router;