const express = require('express');
const jwt = require('jsonwebtoken');
const Message = require('../models/Message');
const Match = require('../models/Match');
const User = require('../models/User');
const Rating = require('../models/Rating');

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

router.post('/match/:userId', verifyToken, async (req, res) => {
    try {
        const otherUserId = req.params.userId;
        
        let match = await Match.findOne({
            $or: [
                { user1Id: req.userId, user2Id: otherUserId },
                { user1Id: otherUserId, user2Id: req.userId }
            ]
        });
        
        if (!match) {
            match = new Match({
                user1Id: req.userId,
                user2Id: otherUserId
            });
            await match.save();
        }
        
        res.json(match);
    } catch (error) {
        res.status(500).json({ message: 'Something went wrong' });
    }
});

router.get('/matches', verifyToken, async (req, res) => {
    try {
        const matches = await Match.find({
            $or: [
                { user1Id: req.userId },
                { user2Id: req.userId }
            ],
            status: 'active'
        });
        
        const matchesWithUsers = await Promise.all(matches.map(async (match) => {
            const otherUserId = match.user1Id.toString() === req.userId ? match.user2Id : match.user1Id;
            const otherUser = await User.findById(otherUserId).select('-password');
            
            const lastMessage = await Message.findOne({
                $or: [
                    { senderId: req.userId, receiverId: otherUserId },
                    { senderId: otherUserId, receiverId: req.userId }
                ]
            }).sort({ createdAt: -1 });
            
            return {
                matchId: match._id,
                user: otherUser,
                lastMessage: lastMessage?.content || null,
                lastMessageTime: lastMessage?.createdAt || null
            };
        }));
        
        res.json(matchesWithUsers);
    } catch (error) {
        res.status(500).json({ message: 'Something went wrong' });
    }
});

router.post('/message/:receiverId', verifyToken, async (req, res) => {
    try {
        const { content } = req.body;
        const receiverId = req.params.receiverId;
        
        if (!content || content.trim() === '') {
            return res.status(400).json({ message: 'Message cannot be empty' });
        }
        
        const match = await Match.findOne({
            $or: [
                { user1Id: req.userId, user2Id: receiverId },
                { user1Id: receiverId, user2Id: req.userId }
            ],
            status: 'active'
        });
        
        if (!match) {
            return res.status(403).json({ message: 'You are not matched with this user' });
        }
        
        const message = new Message({
            senderId: req.userId,
            receiverId: receiverId,
            content: content
        });
        
        await message.save();
        
        res.json(message);
    } catch (error) {
        res.status(500).json({ message: 'Something went wrong' });
    }
});

router.get('/messages/:userId', verifyToken, async (req, res) => {
    try {
        const otherUserId = req.params.userId;
        
        const messages = await Message.find({
            $or: [
                { senderId: req.userId, receiverId: otherUserId },
                { senderId: otherUserId, receiverId: req.userId }
            ]
        }).sort({ createdAt: 1 });
        
        await Message.updateMany(
            { senderId: otherUserId, receiverId: req.userId, isRead: false },
            { isRead: true }
        );
        
        res.json(messages);
    } catch (error) {
        res.status(500).json({ message: 'Something went wrong' });
    }
});

router.post('/end-match/:matchId', verifyToken, async (req, res) => {
    try {
        const { rating, comment } = req.body;
        const matchId = req.params.matchId;
        
        const match = await Match.findById(matchId);
        if (!match) {
            return res.status(404).json({ message: 'Match not found' });
        }
        
        const otherUserId = match.user1Id.toString() === req.userId ? match.user2Id : match.user1Id;
        
        match.status = 'ended';
        match.endedAt = new Date();
        await match.save();
        
        if (rating && rating >= 1 && rating <= 5) {
            const ratingDoc = new Rating({
                raterId: req.userId,
                ratedId: otherUserId,
                matchId: matchId,
                score: rating,
                comment: comment || ''
            });
            await ratingDoc.save();
            
            const ratedUser = await User.findById(otherUserId);
            ratedUser.totalRating += rating;
            ratedUser.ratingCount += 1;
            await ratedUser.save();
        }
        
        res.json({ message: 'Match ended successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Something went wrong' });
    }
});

module.exports = router;