import express from 'express';
import {
    getUserProfile,
    updateUserProfile,
    saveFitnessProfile,
    updateProgress,
    getFitnessProfile
} from '../controllers/userController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.get('/profile', protect, getUserProfile);
router.put('/profile', protect, updateUserProfile);
router.get('/fitness-profile', protect, getFitnessProfile);
router.post('/fitness-profile', protect, saveFitnessProfile);
router.post('/progress', protect, updateProgress);

export default router;
