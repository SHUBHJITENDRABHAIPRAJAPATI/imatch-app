const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    name: {
        type: String,
        default: ''
    },
    isAnonymous: {
        type: Boolean,
        default: true
    },
    interests: {
        type: [String],
        default: []
    },
    totalRating: {
        type: Number,
        default: 0
    },
    ratingCount: {
        type: Number,
        default: 0
    },
    spamCount: {
        type: Number,
        default: 0
    },
    isBanned: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

UserSchema.virtual('averageRating').get(function() {
    if (this.ratingCount === 0) return 0;
    return (this.totalRating / this.ratingCount).toFixed(1);
});

UserSchema.methods.updateRating = function(newRating) {
    this.totalRating += newRating;
    this.ratingCount += 1;
    return this.save();
};

module.exports = mongoose.model('User', UserSchema);