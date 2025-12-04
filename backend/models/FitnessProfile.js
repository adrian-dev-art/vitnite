import mongoose from 'mongoose';

const fitnessProfileSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true
    },
    // NEW: Primary Goal (replaces sportType)
    primaryGoal: {
        type: String,
        enum: ['build_muscle', 'lose_weight', 'endurance', 'general_fitness', 'strength', 'sport_specific'],
        required: true
    },
    // NEW: Multiple Activities
    activities: [{
        type: String,
        enum: ['gym', 'running', 'cycling', 'swimming', 'yoga', 'home_workout', 'sports', 'martial_arts', 'hiking', 'dancing']
    }],
    // Personal Information
    age: {
        type: Number,
        required: true
    },
    gender: {
        type: String,
        enum: ['male', 'female', 'other'],
        required: true
    },
    height: {
        type: Number, // in cm
        required: true
    },
    weight: {
        type: Number, // in kg
        required: true
    },
    // Fitness Background
    experience: {
        type: String,
        enum: ['beginner', 'intermediate', 'advanced'],
        required: true
    },
    // Availability
    availableTime: {
        type: String, // e.g., "30-45 minutes", "60+ minutes"
        required: true
    },
    daysPerWeek: {
        type: Number,
        min: 1,
        max: 7,
        required: true
    },
    // Dynamic Fields (based on activities)
    equipment: [{
        type: String
    }],
    runningPreference: {
        type: String,
        enum: ['Outdoor', 'Treadmill', 'Both', ''],
        default: ''
    },
    yogaStyle: {
        type: String,
        enum: ['Hatha', 'Vinyasa', 'Power', 'Yin', 'Any', ''],
        default: ''
    },
    // Nutrition
    dietaryPreferences: {
        type: String,
        default: ''
    },
    allergies: [{
        type: String
    }],
    // Additional Info
    injuries: {
        type: String,
        default: ''
    },
    // DEPRECATED (kept for backward compatibility)
    sportType: {
        type: String,
        default: null
    },
    goals: {
        type: String,
        default: ''
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

const FitnessProfile = mongoose.model('FitnessProfile', fitnessProfileSchema);

export default FitnessProfile;
