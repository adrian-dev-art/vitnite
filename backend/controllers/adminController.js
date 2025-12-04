import User from '../models/User.js';
import WorkoutPlan from '../models/WorkoutPlan.js';
import MealPlan from '../models/MealPlan.js';
import ApiLog from '../models/ApiLog.js';
import FitnessProfile from '../models/FitnessProfile.js';
import mongoose from 'mongoose';

// Get Overview Analytics
export const getAnalytics = async (req, res) => {
    try {
        const totalUsers = await User.countDocuments();
        const activeWorkoutPlans = await WorkoutPlan.countDocuments({ isActive: true });
        const activeMealPlans = await MealPlan.countDocuments({ isActive: true });

        // Calculate total XP across all users
        const xpResult = await User.aggregate([
            { $group: { _id: null, totalXP: { $sum: "$xp" } } }
        ]);
        const totalXP = xpResult[0]?.totalXP || 0;

        // Get API calls today
        const startOfDay = new Date();
        startOfDay.setHours(0, 0, 0, 0);
        const apiCallsToday = await ApiLog.countDocuments({ timestamp: { $gte: startOfDay } });

        res.json({
            totalUsers,
            activePlans: activeWorkoutPlans + activeMealPlans,
            totalXP,
            apiCallsToday
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching analytics', error: error.message });
    }
};

// Get User Growth (Last 7 days)
export const getUserGrowth = async (req, res) => {
    try {
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

        const growth = await User.aggregate([
            { $match: { createdAt: { $gte: sevenDaysAgo } } },
            {
                $group: {
                    _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
                    count: { $sum: 1 }
                }
            },
            { $sort: { _id: 1 } }
        ]);

        res.json(growth);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching user growth', error: error.message });
    }
};

// Get All Users (Paginated)
export const getUsers = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const search = req.query.search || '';

        const query = search
            ? { $or: [{ name: { $regex: search, $options: 'i' } }, { email: { $regex: search, $options: 'i' } }] }
            : {};

        const users = await User.find(query)
            .select('-password')
            .sort({ createdAt: -1 })
            .skip((page - 1) * limit)
            .limit(limit);

        const total = await User.countDocuments(query);

        res.json({
            users,
            totalPages: Math.ceil(total / limit),
            currentPage: page,
            totalUsers: total
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching users', error: error.message });
    }
};

// Get User Details
export const getUserDetails = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-password');
        if (!user) return res.status(404).json({ message: 'User not found' });

        const workoutPlan = await WorkoutPlan.findOne({ userId: user._id, isActive: true });
        const mealPlan = await MealPlan.findOne({ userId: user._id, isActive: true });

        res.json({ user, workoutPlan, mealPlan });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching user details', error: error.message });
    }
};

// Update User (Ban, Edit Stats)
export const updateUser = async (req, res) => {
    try {
        const { xp, level, isBanned } = req.body;
        const updates = {};

        if (xp !== undefined) updates.xp = xp;
        if (level !== undefined) updates.level = level;
        // Assuming we add an isBanned field to User model later, or handle it here

        const user = await User.findByIdAndUpdate(req.params.id, updates, { new: true }).select('-password');
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Error updating user', error: error.message });
    }
};

// Get Database Stats (Collections & Counts)
export const getDatabaseStats = async (req, res) => {
    try {
        const collections = await mongoose.connection.db.listCollections().toArray();
        const stats = await Promise.all(collections.map(async (col) => {
            const count = await mongoose.connection.db.collection(col.name).countDocuments();
            // Calculate size roughly (optional, or just return count)
            // const stats = await mongoose.connection.db.collection(col.name).stats();
            return {
                name: col.name,
                count: count,
                type: 'collection'
            };
        }));

        res.json(stats.sort((a, b) => a.name.localeCompare(b.name)));
    } catch (error) {
        res.status(500).json({ message: 'Error fetching database stats', error: error.message });
    }
};

// Get Documents in Collection (Paginated)
export const getCollectionDocuments = async (req, res) => {
    try {
        const { collection } = req.params;
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        // Map collection names to Mongoose Models
        const modelMap = {
            'users': User,
            'fitnessprofiles': FitnessProfile,
            'workoutplans': WorkoutPlan,
            'mealplans': MealPlan,
            'apilogs': ApiLog
        };

        let docs;
        let total;

        if (modelMap[collection]) {
            // Use Mongoose Model if available (allows population)
            const Model = modelMap[collection];
            const query = Model.find().skip(skip).limit(limit).sort({ createdAt: -1 });

            // Populate userId for relevant collections
            if (['fitnessprofiles', 'workoutplans', 'mealplans', 'apilogs'].includes(collection)) {
                query.populate('userId', 'name email');
            }

            docs = await query.exec();
            total = await Model.countDocuments();
        } else {
            // Fallback to raw MongoDB driver for unknown collections
            docs = await mongoose.connection.db.collection(collection)
                .find({})
                .skip(skip)
                .limit(limit)
                .toArray();
            total = await mongoose.connection.db.collection(collection).countDocuments();
        }

        res.json({
            documents: docs,
            totalPages: Math.ceil(total / limit),
            currentPage: page,
            totalDocuments: total
        });
    } catch (error) {
        res.status(500).json({ message: 'Error fetching documents', error: error.message });
    }
};

// Create Document
export const createDocument = async (req, res) => {
    try {
        const { collection } = req.params;
        const data = req.body;

        const modelMap = {
            'users': User,
            'fitnessprofiles': FitnessProfile,
            'workoutplans': WorkoutPlan,
            'mealplans': MealPlan,
            'apilogs': ApiLog
        };

        let newDoc;
        if (modelMap[collection]) {
            const Model = modelMap[collection];
            newDoc = await Model.create(data);
        } else {
            const result = await mongoose.connection.db.collection(collection).insertOne(data);
            newDoc = await mongoose.connection.db.collection(collection).findOne({ _id: result.insertedId });
        }

        res.status(201).json(newDoc);
    } catch (error) {
        res.status(500).json({ message: 'Error creating document', error: error.message });
    }
};

// Update Document
export const updateDocument = async (req, res) => {
    try {
        const { collection, id } = req.params;
        const updates = req.body;

        // Remove _id from updates if present to avoid immutable field error
        delete updates._id;

        const modelMap = {
            'users': User,
            'fitnessprofiles': FitnessProfile,
            'workoutplans': WorkoutPlan,
            'mealplans': MealPlan,
            'apilogs': ApiLog
        };

        let updatedDoc;
        if (modelMap[collection]) {
            const Model = modelMap[collection];
            updatedDoc = await Model.findByIdAndUpdate(id, updates, { new: true });
        } else {
            await mongoose.connection.db.collection(collection).updateOne(
                { _id: new mongoose.Types.ObjectId(id) },
                { $set: updates }
            );
            updatedDoc = await mongoose.connection.db.collection(collection).findOne({ _id: new mongoose.Types.ObjectId(id) });
        }

        res.json(updatedDoc);
    } catch (error) {
        res.status(500).json({ message: 'Error updating document', error: error.message });
    }
};

// Delete Document
export const deleteDocument = async (req, res) => {
    try {
        const { collection, id } = req.params;

        const modelMap = {
            'users': User,
            'fitnessprofiles': FitnessProfile,
            'workoutplans': WorkoutPlan,
            'mealplans': MealPlan,
            'apilogs': ApiLog
        };

        if (modelMap[collection]) {
            const Model = modelMap[collection];
            await Model.findByIdAndDelete(id);
        } else {
            await mongoose.connection.db.collection(collection).deleteOne({ _id: new mongoose.Types.ObjectId(id) });
        }

        res.json({ message: 'Document deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting document', error: error.message });
    }
};

// Get API Logs
export const getApiLogs = async (req, res) => {
    try {
        const limit = parseInt(req.query.limit) || 50;
        const logs = await ApiLog.find()
            .sort({ timestamp: -1 })
            .limit(limit)
            .populate('userId', 'name email');

        res.json(logs);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching API logs', error: error.message });
    }
};

// Get Document Relations (for mind map visualization)
export const getDocumentRelations = async (req, res) => {
    try {
        const { collection, id } = req.params;
        const relations = {};

        const modelMap = {
            'users': User,
            'fitnessprofiles': FitnessProfile,
            'workoutplans': WorkoutPlan,
            'mealplans': MealPlan,
        };

        if (!modelMap[collection]) {
            return res.status(400).json({ message: 'Collection not supported for relations' });
        }

        const Model = modelMap[collection];
        const document = await Model.findById(id);

        if (!document) {
            return res.status(404).json({ message: 'Document not found' });
        }

        // Get relations based on collection type
        if (collection === 'users') {
            // Get user's fitness profile
            const fitnessProfile = await FitnessProfile.findOne({ userId: id });
            if (fitnessProfile) {
                relations.fitnessProfile = {
                    _id: fitnessProfile._id,
                    fitnessGoal: fitnessProfile.fitnessGoal,
                    activityLevel: fitnessProfile.activityLevel,
                    targetWeight: fitnessProfile.targetWeight,
                    currentWeight: fitnessProfile.currentWeight
                };
            }

            // Get user's active workout plan
            const workoutPlan = await WorkoutPlan.findOne({ userId: id, isActive: true });
            if (workoutPlan) {
                relations.workoutPlan = {
                    _id: workoutPlan._id,
                    name: workoutPlan.name,
                    difficulty: workoutPlan.difficulty,
                    duration: workoutPlan.duration,
                    exercises: workoutPlan.exercises?.length || 0
                };
            }

            // Get all workout plans (not just active)
            const allWorkoutPlans = await WorkoutPlan.find({ userId: id });
            if (allWorkoutPlans.length > 0) {
                relations.allWorkoutPlans = allWorkoutPlans.map(wp => ({
                    _id: wp._id,
                    name: wp.name,
                    difficulty: wp.difficulty,
                    isActive: wp.isActive
                }));
            }

            // Get user's active meal plan
            const mealPlan = await MealPlan.findOne({ userId: id, isActive: true });
            if (mealPlan) {
                relations.mealPlan = {
                    _id: mealPlan._id,
                    name: mealPlan.name,
                    calorieTarget: mealPlan.calorieTarget,
                    meals: mealPlan.meals?.length || 0
                };
            }

            // Get all meal plans (not just active)
            const allMealPlans = await MealPlan.find({ userId: id });
            if (allMealPlans.length > 0) {
                relations.allMealPlans = allMealPlans.map(mp => ({
                    _id: mp._id,
                    name: mp.name,
                    calorieTarget: mp.calorieTarget,
                    isActive: mp.isActive
                }));
            }
        } else if (collection === 'fitnessprofiles') {
            // Get the user
            const user = await User.findById(document.userId).select('-password');
            if (user) {
                relations.user = {
                    _id: user._id,
                    name: user.name,
                    email: user.email,
                    xp: user.xp,
                    level: user.level
                };
            }

            // Get associated workout and meal plans
            const workoutPlans = await WorkoutPlan.find({ userId: document.userId });
            const mealPlans = await MealPlan.find({ userId: document.userId });

            if (workoutPlans.length > 0) {
                relations.workoutPlans = workoutPlans.map(wp => ({
                    _id: wp._id,
                    name: wp.name,
                    difficulty: wp.difficulty,
                    isActive: wp.isActive
                }));
            }

            if (mealPlans.length > 0) {
                relations.mealPlans = mealPlans.map(mp => ({
                    _id: mp._id,
                    name: mp.name,
                    isActive: mp.isActive
                }));
            }
        } else if (collection === 'workoutplans') {
            // Get the user
            const user = await User.findById(document.userId).select('-password');
            if (user) {
                relations.user = {
                    _id: user._id,
                    name: user.name,
                    email: user.email,
                    xp: user.xp,
                    level: user.level
                };
            }

            // Get fitness profile
            const fitnessProfile = await FitnessProfile.findOne({ userId: document.userId });
            if (fitnessProfile) {
                relations.fitnessProfile = {
                    _id: fitnessProfile._id,
                    fitnessGoal: fitnessProfile.fitnessGoal,
                    activityLevel: fitnessProfile.activityLevel
                };
            }
        } else if (collection === 'mealplans') {
            // Get the user
            const user = await User.findById(document.userId).select('-password');
            if (user) {
                relations.user = {
                    _id: user._id,
                    name: user.name,
                    email: user.email,
                    xp: user.xp,
                    level: user.level
                };
            }

            // Get fitness profile
            const fitnessProfile = await FitnessProfile.findOne({ userId: document.userId });
            if (fitnessProfile) {
                relations.fitnessProfile = {
                    _id: fitnessProfile._id,
                    fitnessGoal: fitnessProfile.fitnessGoal,
                    activityLevel: fitnessProfile.activityLevel
                };
            }
        }

        res.json(relations);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching document relations', error: error.message });
    }
};

