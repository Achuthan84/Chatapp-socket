import { Request, Response } from "express";
import bcrypt from 'bcryptjs'
import jwt from "jsonwebtoken";
import User from "../model/user.js";

export const register = async (req: Request, res: Response) => {
    try {
        const { username, email, password } = req.body;

        const UserExits = await User.findOne({ email });
        if (UserExits) return res.status(400).json({ msg: "USER ALREADY EXITS" })
        const hashpassword = await bcrypt.hash(password, 10);

        await User.create({
            username,
            email,
            password: hashpassword
        })
        return res.status(200).json({ msg: "USER CREATED" });
    } catch (err) {
        res.status(400).json({ msg: err })
    }
}

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(401).json({ msg: "USER NOT FOUND" });
        const isMatch = await bcrypt.compare(password, user.password as string);
        if (!isMatch) return res.status(401).json({ msg: "PASSWORD WRONG" });

        const token = jwt.sign(
            { id: user._id },
            process.env.SECRET_TOKEN as string,
            { expiresIn: "1d" }
        )
        res.json({ token, user })
    } catch (err) {
        res.status(400).json({ msg: err })
    }
}