import Express from "express";
import { getMe, searchUser } from "../controller/user.controller.js";
import { Protect } from "../middleware/auth.middleware.js";

const router = Express.Router();
router.get('/me', Protect, getMe);
router.get('/search', Protect, searchUser);

export default router;