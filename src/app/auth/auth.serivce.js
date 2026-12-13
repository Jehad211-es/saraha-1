
import bcrypt from 'bcryptjs';
import * as userRepository from '../user/user.repository.js';
import { sendMail } from '../../comman/email/nodemailer.js';
import { randomInt } from "node:crypto";
import * as authRepository from "./auth.repository.js";
import { toMs } from '../../comman/utils/time.js';

export async function register(userName, email, password) {
    const existingUser = await userRepository.findUserByEmail(email);

    if (existingUser) {
        throw new Error('User already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userRepository.createUser(userName, email, hashedPassword);
   const code = randomInt(100_000, 999_999);
  await authRepository.createOtp(
    code,
    user._id,
    new Date(Date.now() + toMs(1, 'm'))
);
await sendMail(
    email,
    "Welcome to Saraha",
    `<h3>Welcome to Saraha, ${userName}!</h3>
     <p>Your verification code is: <strong>${code}</strong></p>
     <p>Thank you for joining us.</p>`
);
    return user;
}
