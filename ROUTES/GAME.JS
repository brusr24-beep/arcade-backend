const express = require("express");
const auth = require("../middleware/auth");
const User = require("../models/User");

const router = express.Router();

// SAVE SCORE
router.post("/save", auth, async (req, res) => {
    try {
        const { game, score } = req.body;

        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ error: "User not found" });
        if (user.isBanned) return res.status(403).json({ error: "User is banned" });

        user.scores.push({ game, score });
        await user.save();

        res.json({ message: "Score saved", scores: user.scores });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});

// GET USER SCORES
router.get("/scores", auth, async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ error: "User not found" });

        res.json(user.scores);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});

// LEADERBOARD (top N per game)
router.get("/leaderboard/:game", async (req, res) => {
    try {
        const { game } = req.params;
        const limit = parseInt(req.query.limit) || 10;

        const users = await User.aggregate([
            { $unwind: "$scores" },
            { $match: { "scores.game": game } },
            {
                $group: {
                    _id: "$_id",
                    username: { $first: "$username" },
                    bestScore: { $max: "$scores.score" }
                }
            },
            { $sort: { bestScore: -1 } },
            { $limit: limit }
        ]);

        res.json(users);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
});

module.exports = router;
