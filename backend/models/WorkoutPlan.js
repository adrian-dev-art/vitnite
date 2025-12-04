import mongoose from 'mongoose';

const exerciseSchema = new mongoose.Schema({
    name: String,
    sets: Number,
    reps: String,
    duration: String,
    rest: String,
    description: String,
    tutorialLink: String,
    caloriesBurned: Number,
    difficulty: String,
    benefits: String,
    completed: {
        type: Boolean,
        default: false
    }
});

const dayWorkoutSchema = new mongoose.Schema({
    day: String,
    exercises: [exerciseSchema],
    focus: String,
    notes: String
});

const workoutPlanSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    weekNumber: {
        type: Number,
        default: 1
    },
    schedule: [dayWorkoutSchema],
    tips: [String],
    createdBy: {
        type: String,
        default: 'Groq AI'
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

const WorkoutPlan = mongoose.model('WorkoutPlan', workoutPlanSchema);

export default WorkoutPlan;
