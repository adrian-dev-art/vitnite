import mongoose from 'mongoose';

const mealSchema = new mongoose.Schema({
    title: String,
    type: {
        type: String,
        enum: ['breakfast', 'lunch', 'dinner', 'snack']
    },
    ingredients: [String],
    instructions: String,
    calories: Number,
    protein: Number,
    carbs: Number,
    fats: Number,
    prepTime: String
});

const dayMealSchema = new mongoose.Schema({
    day: String,
    meals: [mealSchema],
    totalCalories: Number,
    totalProtein: Number
});

const mealPlanSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    weekNumber: {
        type: Number,
        default: 1
    },
    schedule: [dayMealSchema],
    nutritionTips: [String],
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

const MealPlan = mongoose.model('MealPlan', mealPlanSchema);

export default MealPlan;
