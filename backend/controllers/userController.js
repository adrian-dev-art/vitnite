import User from '../models/User.js';
import FitnessProfile from '../models/FitnessProfile.js';

// @desc    Get user profile
// @route   GET /api/user/profile
// @access  Private
export const getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('-password');
        const fitnessProfile = await FitnessProfile.findOne({ userId: req.user._id });

        res.json({
            user,
            fitnessProfile
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Update user profile
// @route   PUT /api/user/profile
// @access  Private
export const updateUserProfile = async (req, res) => {
    try {
        const { name, avatar } = req.body;

        const user = await User.findById(req.user._id);

        if (user) {
            user.name = name || user.name;
            user.avatar = avatar || user.avatar;

            const updatedUser = await user.save();

            res.json({
                _id: updatedUser._id,
                name: updatedUser.name,
                email: updatedUser.email,
                avatar: updatedUser.avatar,
                level: updatedUser.level,
                xp: updatedUser.xp,
                streak: updatedUser.streak
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Get fitness profile
// @route   GET /api/user/fitness-profile
// @access  Private
export const getFitnessProfile = async (req, res) => {
    try {
        const profile = await FitnessProfile.findOne({ userId: req.user._id });

        if (profile) {
            res.json(profile);
        } else {
            res.status(404).json({ message: 'Fitness profile not found' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Create or update fitness profile
// @route   POST /api/user/fitness-profile
// @access  Private
export const saveFitnessProfile = async (req, res) => {
    try {
        const profileData = {
            userId: req.user._id,
            ...req.body
        };

        // Check if profile exists
        let profile = await FitnessProfile.findOne({ userId: req.user._id });

        if (profile) {
            // Update existing profile
            profile = await FitnessProfile.findOneAndUpdate(
                { userId: req.user._id },
                profileData,
                { new: true, runValidators: true }
            );
        } else {
            // Create new profile
            profile = await FitnessProfile.create(profileData);
        }

        res.json(profile);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

// @desc    Update user progress (XP, streak)
// @route   POST /api/user/progress
// @access  Private
export const updateProgress = async (req, res) => {
    try {
        const { xpGained, completedWorkout } = req.body;

        const user = await User.findById(req.user._id);

        if (user) {
            // Add XP if provided
            if (xpGained) {
                const levelUpResult = user.addXP(xpGained);

                // Award achievement for leveling up
                if (levelUpResult.leveledUp) {
                    const achievementName = `Level ${levelUpResult.newLevel} Unlocked`;
                    if (!user.achievements.includes(achievementName)) {
                        user.achievements.push(achievementName);
                    }
                }
            }

            // Update streak if workout completed
            if (completedWorkout) {
                user.updateStreak();

                // Award streak achievements
                if (user.streak === 7 && !user.achievements.includes('7 Day Streak')) {
                    user.achievements.push('7 Day Streak');
                }
                if (user.streak === 30 && !user.achievements.includes('30 Day Streak')) {
                    user.achievements.push('30 Day Streak');
                }
            }

            await user.save();

            res.json({
                level: user.level,
                xp: user.xp,
                streak: user.streak,
                achievements: user.achievements,
                leveledUp: xpGained ? user.level !== req.user.level : false
            });
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
};
