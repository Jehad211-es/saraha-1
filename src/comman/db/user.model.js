import mongoose from "mongoose";
const userSchema = new mongoose.Schema(
    {
        userName: {
            type: String,
            required: true,
            minlength: 2,
            maxlength: 20
        },
        email: {
            type: String,
            required: true
        },
        password: {
            type: String,
            required: function () {
                return this.provider === 'local';
            }
        },
        provider: {
            type: String,
            enum: ["google", "local", "facebook"]
        },
        isVerifed: {
            type: Boolean,
            default: false
        },
        isDeleted: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true
    }
);

export const User = mongoose.model("User", userSchema);