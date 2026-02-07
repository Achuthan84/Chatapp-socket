import User from "../model/user.js";
export const getMe = async (req, res) => {
    const user = await User.findById(req.user?.id).select("-password");
    res.json(user);
};
export const searchUser = async (req, res) => {
    try {
        const q = req.query.q || "";
        const filter = q && q.trim().length > 0
            ? { username: { $regex: q, $options: "i" } }
            : {};
        const users = await User.find(filter).select("-password").limit(50);
        return res.json(Array.isArray(users) ? users : []);
    }
    catch (err) {
        console.error("searchUser error:", err);
        return res.status(500).json({ msg: "Search failed", error: String(err) });
    }
};
