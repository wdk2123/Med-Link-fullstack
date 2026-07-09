import Medicine from '../models/Medicine.js'; // <-- This is the line it was crying about!
import Pharmacy from '../models/Pharmacy.js';

// @desc    Add a new medicine
// @route   POST /api/medicines
export const addMedicine = async (req, res) => {
    try {
        const { name, price, quantity, expiryDate } = req.body;

        const pharmacy = await Pharmacy.findOne({ owner: req.user._id });

        if (!pharmacy) {
            return res.status(404).json({ 
                success: false, 
                message: "You must create a pharmacy first before adding medicines." 
            });
        }

        const medicine = await Medicine.create({
            name,
            price,
            quantity,
            expiryDate,
            pharmacyId: pharmacy._id 
        });

        res.status(201).json({
            success: true,
            message: "Medicine added successfully!",
            data: medicine
        });

    } catch (error) {
        console.error("Add Medicine Error:", error.message);
        res.status(500).json({ 
            success: false, 
            message: "Server Error.",
            errorDetails: error.message
        });
    }
};

// @desc    Get all medicines (with Search & Filter)
// @route   GET /api/medicines
export const getMedicines = async (req, res) => {
    try {
        // 1. Check if the user typed a search word in the URL
        const searchWord = req.query.search 
            ? { name: { $regex: req.query.search, $options: 'i' } }
            : {}; 

        // 2. Find medicines and join the pharmacy data
        const medicines = await Medicine.find({ ...searchWord })
            .populate('pharmacyId', 'pharmacyName location licenseNumber'); 

        // 3. Send the results
        res.status(200).json({
            success: true,
            count: medicines.length,
            data: medicines
        });

    } catch (error) {
        console.error("Get Medicines Error:", error.message);
        res.status(500).json({ 
            success: false, 
            message: "Server Error.",
            errorDetails: error.message
        });
    }
};






export const updateMedicine = async (req, res) => {
    try {
        
        let medicine = await Medicine.findById(req.params.id);

        if (!medicine) {
            return res.status(404).json({ success: false, message: "Medicine not found." });
        }

        
        const pharmacy = await Pharmacy.findOne({ owner: req.user._id });

        // 3. SECURITY CHECK: Make sure this pharmacist actually owns this medicine!
        if (medicine.pharmacyId.toString() !== pharmacy._id.toString()) {
            return res.status(403).json({ success: false, message: "You can only edit your own medicines!" });
        }

        
        medicine = await Medicine.findByIdAndUpdate(req.params.id, req.body, {
            new: true, 
            runValidators: true 
        });

        res.status(200).json({ success: true, message: "Medicine updated!", data: medicine });

    } catch (error) {
        console.error("Update Medicine Error:", error.message);
        res.status(500).json({ success: false, message: "Server Error." });
    }
};


export const deleteMedicine = async (req, res) => {
    try {
        const medicine = await Medicine.findById(req.params.id);
        if (!medicine) {
            return res.status(404).json({ success: false, message: "Medicine not found." });
        }

        const pharmacy = await Pharmacy.findOne({ owner: req.user._id });

        // SECURITY CHECK
        if (medicine.pharmacyId.toString() !== pharmacy._id.toString()) {
            return res.status(403).json({ success: false, message: "You can only delete your own medicines!" });
        }

        // Delete the medicine
        await medicine.deleteOne();

        res.status(200).json({ success: true, message: "Medicine deleted successfully!" });

    } catch (error) {
        console.error("Delete Medicine Error:", error.message);
        res.status(500).json({ success: false, message: "Server Error." });
    }
};