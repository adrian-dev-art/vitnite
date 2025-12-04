import groqService from '../services/groqService.js';
import FitnessProfile from '../models/FitnessProfile.js';
import WorkoutPlan from '../models/WorkoutPlan.js';
import MealPlan from '../models/MealPlan.js';

// @desc    Generate workout and meal plan using Groq AI
// @route   POST /api/ai/generate-plan
// @access  Private
export const generatePlan = async (req, res) => {
    try {
        // Get user's fitness profile
        const fitnessProfile = await FitnessProfile.findOne({ userId: req.user._id });

        if (!fitnessProfile) {
            return res.status(400).json({
                message: 'Please complete your fitness profile first'
            });
        }

        // Generate plan using Groq AI
        const aiResponse = await groqService.generateFitnessPlan(fitnessProfile, req.user);

        // Deactivate old plans
        await WorkoutPlan.updateMany(
            { userId: req.user._id },
            { isActive: false }
        );
        await MealPlan.updateMany(
            { userId: req.user._id },
            { isActive: false }
        );

        // Save new workout plan
        const workoutPlan = await WorkoutPlan.create({
            userId: req.user._id,
            ...aiResponse.workoutPlan
        });

        // Save new meal plan
        const mealPlan = await MealPlan.create({
            userId: req.user._id,
            ...aiResponse.mealPlan
        });

        res.json({
            message: 'Plans generated successfully!',
            workoutPlan,
            mealPlan
        });
    } catch (error) {
        console.error('Error generating plan:', error);
        res.status(500).json({
            message: 'Failed to generate plan',
            error: error.message
        });
    }
};

// @desc    Get active workout plan
// @route   GET /api/ai/workout-plan
// @access  Private
export const getWorkoutPlan = async (req, res) => {
    try {
        const workoutPlan = await WorkoutPlan.findOne({
            userId: req.user._id,
            isActive: true
        }).sort({ createdAt: -1 });

        if (!workoutPlan) {
            return res.status(404).json({ message: 'No active workout plan found' });
        }

        res.json(workoutPlan);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get active meal plan
// @route   GET /api/ai/meal-plan
// @access  Private
export const getMealPlan = async (req, res) => {
    try {
        const mealPlan = await MealPlan.findOne({
            userId: req.user._id,
            isActive: true
        }).sort({ createdAt: -1 });

        if (!mealPlan) {
            return res.status(404).json({ message: 'No active meal plan found' });
        }

        res.json(mealPlan);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Update exercise completion status
// @route   PUT /api/ai/workout-plan/exercise/:dayIndex/:exerciseIndex
// @access  Private
export const updateExerciseStatus = async (req, res) => {
    try {
        const { dayIndex, exerciseIndex } = req.params;
        const { completed } = req.body;

        const workoutPlan = await WorkoutPlan.findOne({
            userId: req.user._id,
            isActive: true
        });

        if (!workoutPlan) {
            return res.status(404).json({ message: 'No active workout plan found' });
        }

        workoutPlan.schedule[dayIndex].exercises[exerciseIndex].completed = completed;
        await workoutPlan.save();

        res.json(workoutPlan);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};
