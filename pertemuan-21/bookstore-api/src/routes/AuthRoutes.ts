import {Router} from "express";
import AuthController from "../controllers/AuthController.ts";

const router = Router();

router.post('/register', AuthController.register);

export default router;