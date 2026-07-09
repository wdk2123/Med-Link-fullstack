import mongoose from 'mongoose';

const reservationSchema = new mongoose.Schema(
    {
        patientName: {
            type: String,
            required: [true, 'Patient name is required']
        },
        patientPhone: {
            type: String,
            required: [true, 'Patient phone number is required']
        },
        reservationCode: {
            type: String,
            required: true,
            unique: true
        },
        medicineId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Medicine',
            required: true
        },
        userId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User', // The logged-in patient who made the reservation
            required: true
        },
        status: {
            type: String,
            enum: ['Pending', 'Completed', 'Cancelled'],
            default: 'Pending'
        }
    },
    { timestamps: true }
);

export default mongoose.model('Reservation', reservationSchema);