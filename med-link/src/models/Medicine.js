import mongoose from 'mongoose';

const medicineSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Medicine name is required'],
            trim: true
        },
        price: {
            type: Number,
            required: [true, 'Price is required'],
            min: [0, 'Price cannot be negative']
        },
        quantity: {
            type: Number,
            required: [true, 'Quantity is required'],
            min: [0, 'Quantity cannot be negative']
        },
        expiryDate: {
            type: Date,
            required: [true, 'Expiry date is required']
        },
        pharmacyId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Pharmacy', // This links the Medicine to a specific Pharmacy
            required: true
        }
    },
    { timestamps: true }
);

export default mongoose.model('Medicine', medicineSchema);