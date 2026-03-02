import jwt from 'jsonwebtoken';

const Authentication = async (req, res, next) => {
    try {
        const auth_header = req.headers['authorization'];
        if (!auth_header) {
            return res.status(401).json({ status: "fail", message: "Token missing" });
        }

        const token = auth_header.split(' ')[1];
        if (!token) {
            return res.status(401).json({ status: "fail", message: "Invalid format" });
        }

        jwt.verify(token, process.env.JWT_SECRET, (error, decoded) => {
            if (error) {
                return res.status(403).json({ status: "fail", message: "Invalid token" });
            }

            // Set user info to headers for easier access in controllers
            req.headers['email'] = decoded.email || decoded.data;
            req.headers['user_id'] = decoded.user_id;
            req.headers['role'] = decoded.role;

            next();
        });
    } catch (error) {
        res.status(500).json({ status: "fail", message: error.message });
    }
};

export default Authentication;
