import Pharmacy from '../models/Pharmacy.js'; 
export const createPharmacy = async (req, res) => {
    try {
        const { pharmacyName, licenseNumber, location } = req.body;

        const existingPharmacy = await Pharmacy.findOne({ licenseNumber });
        if (existingPharmacy) {
            return res.status(400).json({ 
                success: false, 
                message: "A pharmacy with this license number already exists." 
            });
        }

        const pharmacy = await Pharmacy.create({
            pharmacyName,
            licenseNumber,
            location,
            owner: req.user._id 
        });

        res.status(201).json({
            success: true,
            message: "Pharmacy registered successfully! Waiting for Admin verification.",
            data: pharmacy
        });

    } catch (error) {
        console.error("Create Pharmacy Error:", error.message);
        res.status(500).json({ 
            success: false, 
            message: "Server Error.",
            errorDetails: error.message
        });
    }
};