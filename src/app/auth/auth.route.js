import { Router } from "express";
import * as authcontroller from './auth.controller.js';

export const authRouter = Router();
authRouter.post('/register',authcontroller.register);