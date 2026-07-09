import mongoose from 'mongoose';

const pharmacySchema = new mongoose.Schema(
    {
        pharmacyName: {
            type: String,
            required: [true, 'Pharmacy name is required'],
            trim: true
        },
        licenseNumber: {
            type: String,
            required: [true, 'License number is required'],
            unique: true
        },
        location: {
            type: String,
            required: [true, 'Location/Sub-city is required']
        },
        isVerified: {
            type: Boolean,
            default: false // Super Admin must change this to true later
        },
        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User', // This links the Pharmacy to a specific User (Pharmacist)
            required: true
        }
    },
    { timestamps: true }
);

export default mongoose.model('Pharmacy', pharmacySchema);