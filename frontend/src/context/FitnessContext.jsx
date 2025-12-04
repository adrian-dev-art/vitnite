import { createContext, useContext, useState } from 'react';
import api from '../utils/api';

const FitnessContext = createContext();

export const useFitness = () => {
    const context = useContext(FitnessContext);
    if (!context) {
        throw new Error('useFitness must be used within FitnessProvider');
    }
    return context;
};

export const FitnessProvider = ({ children }) => {
    const [fitnessProfile, setFitnessProfile] = useState(null);
    const [workoutPlan, setWorkoutPlan] = useState(null);
    const [mealPlan, setMealPlan] = useState(null);
    const [loading, setLoading] = useState(false);

    const saveFitnessProfile = async (profileData) => {
        try {
            setLoading(true);
            const response = await api.post('/user/fitness-profile', profileData);
            setFitnessProfile(response.data);
            return { success: true };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Failed to save profile'
            };
        } finally {
            setLoading(false);
        }
    };

    const generatePlans = async () => {
        try {
            setLoading(true);
            const response = await api.post('/ai/generate-plan');
            setWorkoutPlan(response.data.workoutPlan);
            setMealPlan(response.data.mealPlan);
            return { success: true, data: response.data };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Failed to generate plans'
            };
        } finally {
            setLoading(false);
        }
    };

    const fetchWorkoutPlan = async () => {
        try {
            const response = await api.get('/ai/workout-plan');
            setWorkoutPlan(response.data);
            return response.data;
        } catch (error) {
            console.error('Failed to fetch workout plan:', error);
            return null;
        }
    };

    const fetchMealPlan = async () => {
        try {
            const response = await api.get('/ai/meal-plan');
            setMealPlan(response.data);
            return response.data;
        } catch (error) {
            console.error('Failed to fetch meal plan:', error);
            return null;
        }
    };

    const updateExerciseStatus = async (dayIndex, exerciseIndex, completed) => {
        try {
            const response = await api.put(
                `/ai/workout-plan/exercise/${dayIndex}/${exerciseIndex}`,
                { completed }
            );
            setWorkoutPlan(response.data);
            return { success: true };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Failed to update exercise'
            };
        }
    };

    const updateProgress = async (xpGained, completedWorkout = false) => {
        try {
            const response = await api.post('/user/progress', {
                xpGained,
                completedWorkout
            });
            return { success: true, data: response.data };
        } catch (error) {
            return {
                success: false,
                message: error.response?.data?.message || 'Failed to update progress'
            };
        }
    };

    const value = {
        fitnessProfile,
        workoutPlan,
        mealPlan,
        loading,
        saveFitnessProfile,
        generatePlans,
        fetchWorkoutPlan,
        fetchMealPlan,
        updateExerciseStatus,
        updateProgress
    };

    return (
        <FitnessContext.Provider value={value}>
            {children}
        </FitnessContext.Provider>
    );
};
