
import { Router } from "express";
import { validateRegisterUser, validateLoginUser } from "../validator/auth.validator.js";
import authController from "../controllers/auth.controller.js";

const router = Router()

router.post('/register', validateRegisterUser, authController.RegisterUser)

router.post('/login', validateLoginUser, authController.LoginUser)


export default router