import express from "express";
import { register, login, logout } from "../controller/authController.js";
import { auth } from "../middleware/auth.js";
import { upload } from "../util/upload.js";

const router = express.Router();

router.post("/register", upload.single('profilePic'), register);
router.post("/login", login);
router.post("/logout", auth, logout);

export default router;
