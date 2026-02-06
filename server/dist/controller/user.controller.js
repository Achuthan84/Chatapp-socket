import User from "../model/user.js";
export const getMe = async (req, res) => {
    const user = await User.findById(req.user?.id).select("-password");
    res.json(user);
};
export const searchUser = async (req, res) => {
    const query = req.query.q;
    if (!query)
        return res.json([]);
    const users = await User.findOne({
        username: { $regex: query, $option: "i" }
    }).select("-password");
    res.json(users);
};
