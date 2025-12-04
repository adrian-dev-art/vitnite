import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: function () {
            return this.authProvider === 'local';
        }
    },
    name: {
        type: String,
        required: true
    },
    avatar: {
        type: String,
        default: null
    },
    authProvider: {
        type: String,
        enum: ['local', 'google', 'github'],
        default: 'local'
    },
    socialId: {
        type: String,
        default: null
    },
    // Gamification fields
    level: {
        type: Number,
        default: 1
    },
    xp: {
        type: Number,
        default: 0
    },
    streak: {
        type: Number,
        default: 0
    },
    lastWorkoutDate: {
        type: Date,
        default: null
    },
    achievements: [{
        type: String
    }],
    createdAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

// Hash password before saving (only for local auth)
userSchema.pre('save', async function () {
    if (!this.isModified('password') || !this.password) {
        return;
    }

    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
});

// Method to compare passwords
userSchema.methods.comparePassword = async function (candidatePassword) {
    if (!this.password) return false;
    return await bcrypt.compare(candidatePassword, this.password);
};

// Method to add XP and update level
userSchema.methods.addXP = function (points) {
    this.xp += points;

    // Level up calculation (100 XP per level)
    const newLevel = Math.floor(this.xp / 100) + 1;

    if (newLevel > this.level) {
        this.level = newLevel;
        return { leveledUp: true, newLevel };
    }

    return { leveledUp: false };
};

// Method to update streak
userSchema.methods.updateStreak = function () {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (!this.lastWorkoutDate) {
        this.streak = 1;
    } else {
        const lastDate = new Date(this.lastWorkoutDate);
        lastDate.setHours(0, 0, 0, 0);

        const diffTime = today - lastDate;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays === 1) {
            this.streak += 1;
        } else if (diffDays > 1) {
            this.streak = 1;
        }
    }

    this.lastWorkoutDate = new Date();
};

const User = mongoose.model('User', userSchema);

export default User;
