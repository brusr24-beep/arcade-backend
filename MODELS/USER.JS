const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
    {
        username: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        password: { type: String, required: true },
        ipAddress: { type: String },
        lastLogin: { type: Date },
        isAdmin: { type: Boolean, default: false },
        isBanned: { type: Boolean, default: false },
        scores: [
            {
                game: String,
                score: Number,
                date: { type: Date, default: Date.now }
            }
        ]
    },
    { timestamps: true }
);

module.exports = mongoose.model("User", UserSchema);
