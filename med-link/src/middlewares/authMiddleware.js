import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// 1.
export const protect = async (req, res, next) => {
    let token;

    // Check if the request has an authorization header that starts with "Bearer"
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            
            token = req.headers.authorization.split(' ')[1];

            // Verify the token using our Secret Key
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Find the user in the database, but DON'T grab their password
            req.user = await User.findById(decoded.id).select('-password');

            // Move on to the next step (the controller)
            next();
        } catch (error) {
            console.error("Token verification failed:", error.message);
            res.status(401).json({ success: false, message: "Not authorized, token failed" });
        }
    }

    if (!token) {
        res.status(401).json({ success: false, message: "Not authorized, no token provided" });
    }
};

// 2. The "Role" Bouncer: Checks if you have the right job title
export const authorize = (...roles) => {
    return (req, res, next) => {
        // If the user's role is not in the allowed list, kick them out
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({ 
                success: false, 
                message: `User role '${req.user.role}' is not allowed to access this route` 
            });
        }
        // If they have the right role, let them through
        next();
    };
};