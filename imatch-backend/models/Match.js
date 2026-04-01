const mongoose = require('mongoose');

const MatchSchema = new mongoose.Schema({
    user1Id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    user2Id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'active', 'ended'],
        default: 'active'
    },
    endedAt: {
        type: Date
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Match', MatchSchema);