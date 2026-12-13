import { Otp } from "../../comman/db/otp.model.js";
export async function createOtp(code, userid, expiresAt) {
    return await Otp.create({
        code,
        userId: userid,
        expiresAt
    });
}