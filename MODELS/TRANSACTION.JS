const mongoose = require("mongoose");

const TxSchema = new mongoose.Schema({
    userId:     mongoose.Schema.Types.ObjectId,
    type:       String, // "win" or "loss"
    amount:     Number,
    level:      Number,
    multiplier: Number,
    time:       { type: Date, default: Date.now }
});

module.exports = mongoose.model("Transaction", TxSchema);
