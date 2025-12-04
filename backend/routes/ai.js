import express from 'express';
import {
    generatePlan,
    getWorkoutPlan,
    getMealPlan,
    updateExerciseStatus
} from '../controllers/aiController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/generate-plan', protect, generatePlan);
router.get('/workout-plan', protect, getWorkoutPlan);
router.get('/meal-plan', protect, getMealPlan);
router.put('/workout-plan/exercise/:dayIndex/:exerciseIndex', protect, updateExerciseStatus);

export default router;
