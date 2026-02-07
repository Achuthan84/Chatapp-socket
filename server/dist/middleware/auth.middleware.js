import jwt from "jsonwebtoken";
export const Protect = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    // Expect header like: 'Bearer <token>' (case-insensitive)
    if (!authHeader || !/^Bearer\s+/i.test(String(authHeader))) {
        console.warn('[Auth] Missing or malformed Authorization header:', authHeader);
        return res.status(401).json({ msg: "Not authorized" });
    }
    const token = String(authHeader).split(/\s+/)[1];
    try {
        const decoded = jwt.verify(token, process.env.SECRET_TOKEN);
        req.user = decoded;
        next();
    }
    catch (err) {
        console.warn('[Auth] Token verification failed:', err);
        res.status(401).json({ message: "Token invalid" });
    }
};
