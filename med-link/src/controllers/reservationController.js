import Reservation from '../models/Reservation.js';
import Medicine from '../models/Medicine.js';
import Pharmacy from '../models/Pharmacy.js'; 


// @desc    Create a reservation and reduce medicine stock
// @route   POST /api/reservations
export const createReservation = async (req, res) => {
    try {
        const { patientName, patientPhone, medicineId } = req.body;

        // 1. Safely find the medicine AND subtract 1 from quantity AT THE SAME TIME
        // { $gt: 0 } ensures it only works if quantity is Greater Than 0
        const medicine = await Medicine.findOneAndUpdate(
            { _id: medicineId, quantity: { $gt: 0 } },
            { $inc: { quantity: -1 } }, 
            { new: true } // Returns the updated medicine data
        );

        // 2. If medicine is null, it means it was not found OR out of stock
        if (!medicine) {
            return res.status(400).json({ 
                success: false, 
                message: "Sorry, this medicine is out of stock!" 
            });
        }

        // 3. Generate a unique 6-character reservation code (e.g., "MED-A9B2")
        const randomString = Math.random().toString(36).substring(2, 6).toUpperCase();
        const reservationCode = `MED-${randomString}`;

        // 4. Create the Reservation ticket
        const reservation = await Reservation.create({
            patientName,
            patientPhone,
            reservationCode,
            medicineId,
            userId: req.user._id // The logged-in patient
        });

        // 5. Send success response with the code
        res.status(201).json({
            success: true,
            message: "Reservation successful!",
            reservationCode: reservation.reservationCode,
            data: reservation
        });

    } catch (error) {
        console.error("Create Reservation Error:", error.message);
        res.status(500).json({ 
            success: false, 
            message: "Server Error.",
            errorDetails: error.message 
        });
    }
};



export const getPharmacyReservations = async (req, res) => {
    try {
        // 1. Find the pharmacy owned by the logged-in pharmacist
        const pharmacy = await Pharmacy.findOne({ owner: req.user._id });

        if (!pharmacy) {
            return res.status(404).json({ success: false, message: "Pharmacy not found." });
        }

        // 2. Find all medicines that belong to this pharmacy
        const medicines = await Medicine.find({ pharmacyId: pharmacy._id });
        const medicineIds = medicines.map(med => med._id);

        // 3. Find all reservations that match those medicine IDs
        const reservations = await Reservation.find({ medicineId: { $in: medicineIds } })
            .populate('medicineId', 'name price') // Get medicine details
            .populate('userId', 'username');      // Get patient username

        res.status(200).json({
            success: true,
            count: reservations.length,
            data: reservations
        });

    } catch (error) {
        console.error("Get Reservations Error:", error.message);
        res.status(500).json({ success: false, message: "Server Error." });
    }
};