import express from 'express';
import Partner from '../models/Partner.js';
import Voucher from '../models/Voucher.js';
import { protect, admin } from '../middleware/auth.js';

const router = express.Router();

// @desc    Get all partners
// @route   GET /api/partners
// @access  Public (or Private)
router.get('/', async (req, res) => {
    try {
        const partners = await Partner.find({});
        res.json(partners);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// @desc    Create a partner
// @route   POST /api/partners
// @access  Private/Admin
router.post('/', protect, admin, async (req, res) => {
    const { name, type, address, coordinates, reward } = req.body;

    try {
        const partner = new Partner({
            name,
            type,
            address,
            location: {
                type: 'Point',
                coordinates // [long, lat]
            },
            reward
        });

        const createdPartner = await partner.save();
        res.status(201).json(createdPartner);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// @desc    Delete a partner
// @route   DELETE /api/partners/:id
// @access  Private/Admin
router.delete('/:id', protect, admin, async (req, res) => {
    try {
        const partner = await Partner.findById(req.params.id);

        if (partner) {
            await partner.deleteOne();
            res.json({ message: 'Partner removed' });
        } else {
            res.status(404).json({ message: 'Partner not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

// @desc    Generate Voucher
// @route   POST /api/partners/voucher
// @access  Private
router.post('/voucher', protect, async (req, res) => {
    const { partnerId } = req.body;

    try {
        const partner = await Partner.findById(partnerId);
        if (!partner) {
            return res.status(404).json({ message: 'Partner not found' });
        }

        const code = `VOUCHER-${Math.random().toString(36).substring(7).toUpperCase()}`;

        const voucher = new Voucher({
            code,
            partner: partnerId,
            discount: partner.reward,
            user: req.user._id,
            validUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days
        });

        await voucher.save();
        res.status(201).json(voucher);
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

export default router;
