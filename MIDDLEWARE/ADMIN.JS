const User = require("../models/User");

module.exports = async function (req, res, next) {
    try {
        const user = await User.findById(req.user.id);
        if (!user || !user.isAdmin) {
            return res.status(403).json({ error: "Admin access only" });
        }
        next();
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Server error" });
    }
};
