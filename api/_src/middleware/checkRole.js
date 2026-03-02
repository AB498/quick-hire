const check_role = (...allowed_roles) => {
    return (req, res, next) => {
        try {
            const user_role = req.headers['role'];
            if (!allowed_roles.includes(user_role)) {
                return res.status(403).json({
                    status: "fail",
                    message: "Access Denied: You do not have the required permissions"
                });
            }
            next();
        } catch (error) {
            res.status(500).json({ status: "fail", message: error.message });
        }
    };
};

export default check_role;
