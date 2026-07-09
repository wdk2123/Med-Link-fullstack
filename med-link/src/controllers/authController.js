import User from '../models/User.js';
import jwt from 'jsonwebtoken'; 


export const register = async (req, res) => {
    // 
    try {
        const { username, password, role } = req.body;
        const userExists = await User.findOne({ username });
        if (userExists) {
            return res.status(400).json({ success: false, message: "Username already exists." });
        }
        const user = await User.create({ username, password, role });
        res.status(201).json({
            success: true,
            message: "User registered successfully!",
            data: { id: user._id, username: user.username, role: user.role }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: "Server Error." });
    }
};

// 

export const login = async (req, res) => {
    try {
        const { username, password } = req.body;

        // 
        const user = await User.findOne({ username });

        // 
        if (user && (await user.matchPassword(password))) {
            
            // 
            const token = jwt.sign(
                { id: user._id, role: user.role }, // 
                process.env.JWT_SECRET,            // 
                { expiresIn: process.env.JWT_EXPIRE } // 
            );

            // 4. 
            res.status(200).json({
                success: true,
                message: "Login successful!",
                token: token, // 
                data: {
                    id: user._id,
                    username: user.username,
                    role: user.role
                }
            });
        } else {
            // 
            res.status(401).json({ 
                success: false, 
                message: "Invalid username or password" 
            });
        }
    } catch (error) {
        console.error("Login Error:", error.message);
        res.status(500).json({ success: false, message: "Server Error during login." });
    }
};