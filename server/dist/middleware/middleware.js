import jwt from "jsonwebtoken";
export const Protect = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || authHeader.startsWith("bearer ")) {
        return res.status(401).json({ msg: "Not authorized" });
    }
    const token = authHeader.split(" ")[1];
    try {
        const decoded = jwt.verify(token, process.env.SECRET_TOKEN);
        req.user = decoded;
        next();
    }
    catch {
        res.status(401).json({ message: "Token invalid" });
    }
};
