import express from "express";
import { sendMssage, getMessage } from "../controller/message.controller.js";
import { Protect } from "../middleware/auth.middleware.js";
import { upload } from "../middleware/upload.middleware.js";
const router = express.Router();
// Accept multipart/form-data with optional file field named 'file'
router.post('/', Protect, upload.single('file'), sendMssage);
router.get('/:userId', Protect, getMessage);
export default router;
