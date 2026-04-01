const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const router = express.Router();

const verifyToken = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
        return res.status(401).json({ message: 'No token provided' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.userId;
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Invalid token' });
    }
};

router.get('/profile', verifyToken, async (req, res) => {
    try {
        const user = await User.findById(req.userId).select('-password');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Something went wrong' });
    }
});

router.put('/profile', verifyToken, async (req, res) => {
    try {
        const { name, isAnonymous, interests } = req.body;
        
        const updates = {};
        if (name !== undefined) updates.name = name;
        if (isAnonymous !== undefined) updates.isAnonymous = isAnonymous;
        if (interests !== undefined) updates.interests = interests;
        
        const user = await User.findByIdAndUpdate(
            req.userId,
            updates,
            { new: true }
        ).select('-password');
        
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Something went wrong' });
    }
});

router.get('/matches', verifyToken, async (req, res) => {
    try {
        const currentUser = await User.findById(req.userId);
        
        const matches = await User.find({
            _id: { $ne: req.userId },
            interests: { $in: currentUser.interests },
            isBanned: false
        }).select('-password').limit(10);
        
        const matchesWithScore = matches.map(user => {
            const commonInterests = user.interests.filter(i => 
                currentUser.interests.includes(i)
            );
            const score = (commonInterests.length / Math.max(user.interests.length, currentUser.interests.length)) * 100;
            return {
                ...user.toObject(),
                matchScore: Math.round(score),
                commonInterests: commonInterests
            };
        });
        
        matchesWithScore.sort((a, b) => b.matchScore - a.matchScore);
        
        res.json(matchesWithScore);
    } catch (error) {
        res.status(500).json({ message: 'Something went wrong' });
    }
});

router.get('/interests', verifyToken, async (req, res) => {
    const interests = [
        'Technology', 'Programming', 'Gaming', 'Music', 'Movies',
        'Sports', 'Reading', 'Travel', 'Food', 'Photography',
        'Art', 'Fitness', 'Yoga', 'Meditation', 'Business',
        'Startups', 'Science', 'History', 'Politics', 'Fashion',
        'Dancing', 'Writing', 'Podcasts', 'Animals', 'Nature'
    ];
    res.json(interests);
});

module.exports = router;