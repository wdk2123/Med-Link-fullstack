import express from 'express';
import cors from 'cors';


import authRoutes from './routes/authRoutes.js';
import pharmacyRoutes from './routes/pharmacyRoutes.js';
import medicineRoutes from './routes/medicineRoutes.js';
import reservationRoutes from './routes/reservationRoutes.js';
import adminRoutes from "./routes/adminRoutes.js";

const app = express();


app.use(cors({origin: "http://localhost:3000"}));
app.use(express.json()); 


app.use('/api/auth', authRoutes);
app.use('/api/pharmacies', pharmacyRoutes);
app.use('/api/medicines', medicineRoutes);
app.use('/api/reservations', reservationRoutes);
app.use('/api/admin', adminRoutes);

export default app;