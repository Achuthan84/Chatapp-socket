import express from "express";
import { sendMssage, getMessage } from "../controller/message.controller.js";
import { Protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post('/',Protect, sendMssage);
router.get('/:userId',Protect, getMessage);

export default router;