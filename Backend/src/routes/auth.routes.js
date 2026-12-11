
import { Router } from "express";
import { validateRegisterUser, validateLoginUser } from "../validator/auth.validator.js";
import { RegisterUser, LoginUser, googlecallback } from "../controllers/auth.controller.js";
import passport from "passport";

const router = Router()

router.post('/register', validateRegisterUser, RegisterUser)

router.post('/login', validateLoginUser, LoginUser)

router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }))


router.get('/google/callback', passport.authenticate('google', { session: false }),
    googlecallback)

export default router