import { Schema, model } from "mongoose";

const otpSchema = new Schema({
    code: {
        type: String,
        required: true
    },

    userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    expiresAt: {
        type: Date,
        expires: 0,
        required: true
    }
});

export const Otp = model("Otp", otpSchema);