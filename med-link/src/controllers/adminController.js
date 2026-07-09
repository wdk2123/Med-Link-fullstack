import Pharmacy from '../models/Pharmacy.js';


export const getUnverifiedPharmacies = async (req, res) => {
    try {
        
        const pharmacies = await Pharmacy.find({ isVerified: false }).populate('owner', 'username');

        res.status(200).json({
            success: true,
            count: pharmacies.length,
            data: pharmacies
        });
    } catch (error) {
        console.error("Get Unverified Pharmacies Error:", error.message);
        res.status(500).json({ success: false, message: "Server Error." });
    }
};


export const verifyPharmacy = async (req, res) => {
    try {
        
        const pharmacy = await Pharmacy.findByIdAndUpdate(
            req.params.id,
            { isVerified: true },
            { new: true } 
        );

        if (!pharmacy) {
            return res.status(404).json({ success: false, message: "Pharmacy not found." });
        }

        res.status(200).json({
            success: true,
            message: "Pharmacy has been successfully verified!",
            data: pharmacy
        });

    } catch (error) {
        console.error("Verify Pharmacy Error:", error.message);
        res.status(500).json({ success: false, message: "Server Error." });
    }
};