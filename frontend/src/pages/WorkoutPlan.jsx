import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, ExternalLink } from 'lucide-react';
import { useFitness } from '../context/FitnessContext';
import { useAuth } from '../context/AuthContext';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import ExerciseCard from '../components/workout/ExerciseCard';

const WorkoutPlan = () => {
    const navigate = useNavigate();
    const { fetchWorkoutPlan, workoutPlan, updateExerciseStatus, updateProgress } = useFitness();
    const { user, updateUser } = useAuth();
    const [loading, setLoading] = useState(true);
    const [selectedDay, setSelectedDay] = useState(new Date().getDay());

    useEffect(() => {
        const loadPlan = async () => {
            await fetchWorkoutPlan();
            setLoading(false);
        };
        loadPlan();
    }, []);

    const handleExerciseComplete = async (dayIndex, exerciseIndex, completed) => {
        await updateExerciseStatus(dayIndex, exerciseIndex, completed);

        // Award XP for completing exercise
        if (completed) {
            const result = await updateProgress(10, true);
            if (result.success) {
                updateUser({ ...user, ...result.data });
            }
        }
    };

    if (loading) {
        return (
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '100vh'
            }}>
                <div className="spinner" />
            </div>
        );
    }

    if (!workoutPlan) {
        return (
            <div className="container" style={{ padding: '3rem 1rem', textAlign: 'center' }}>
                <h2>No workout plan found</h2>
                <p>Complete your fitness profile to generate a personalized plan</p>
                <Button onClick={() => navigate('/onboarding')}>
                    Start Onboarding
                </Button>
            </div>
        );
    }

    const currentDay = workoutPlan.schedule[selectedDay];

    return (
        <div style={{ minHeight: '100vh', paddingBottom: '3rem' }}>
            {/* Header */}
            <div style={{
                background: 'var(--bg-secondary)',
                borderBottom: '1px solid var(--border-color)',
                padding: '1.5rem 0',
                marginBottom: '3rem'
            }}>
                <div className="container">
                    <Button variant="secondary" onClick={() => navigate('/dashboard')} style={{ marginBottom: '1rem' }}>
                        <ArrowLeft size={20} />
                        Back to Dashboard
                    </Button>
                    <h1>Your Workout Plan</h1>
                    <p style={{ marginBottom: 0 }}>Week {workoutPlan.weekNumber} - Stay consistent!</p>
                </div>
            </div>

            <div className="container">
                {/* Day Selector */}
                <div style={{ marginBottom: '2rem' }}>
                    <div style={{
                        display: 'flex',
                        gap: '0.5rem',
                        overflowX: 'auto',
                        paddingBottom: '0.5rem'
                    }}>
                        {workoutPlan.schedule.map((day, index) => (
                            <motion.button
                                key={index}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setSelectedDay(index)}
                                style={{
                                    padding: '0.75rem 1.5rem',
                                    background: selectedDay === index ? 'var(--gradient-primary)' : 'var(--bg-tertiary)',
                                    border: selectedDay === index ? 'none' : '1px solid var(--border-color)',
                                    borderRadius: 'var(--radius-md)',
                                    color: 'var(--text-primary)',
                                    cursor: 'pointer',
                                    fontWeight: selectedDay === index ? '600' : '400',
                                    whiteSpace: 'nowrap',
                                    transition: 'all var(--transition-normal)'
                                }}
                            >
                                {day.day}
                            </motion.button>
                        ))}
                    </div>
                </div>

                {/* Current Day Workout */}
                {currentDay && (
                    <motion.div
                        key={selectedDay}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        <Card style={{ marginBottom: '2rem' }}>
                            <h2 style={{ marginBottom: '0.5rem' }}>{currentDay.day}</h2>
                            <p style={{ marginBottom: '1rem' }}>
                                <strong>Focus:</strong> {currentDay.focus}
                            </p>
                            {currentDay.notes && (
                                <div style={{
                                    padding: '0.75rem 1rem',
                                    background: 'var(--bg-tertiary)',
                                    borderRadius: 'var(--radius-md)',
                                    fontSize: '0.875rem',
                                    color: 'var(--text-secondary)'
                                }}>
                                    💡 {currentDay.notes}
                                </div>
                            )}
                        </Card>

                        {/* Exercises */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {currentDay.exercises?.map((exercise, exerciseIndex) => (
                                <ExerciseCard
                                    key={exerciseIndex}
                                    exercise={exercise}
                                    onComplete={(completed) => handleExerciseComplete(selectedDay, exerciseIndex, completed)}
                                />
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Tips */}
                {workoutPlan.tips && workoutPlan.tips.length > 0 && (
                    <Card style={{ marginTop: '2rem' }}>
                        <h3 style={{ marginBottom: '1rem' }}>💪 Pro Tips</h3>
                        <ul style={{ margin: 0, paddingLeft: '1.5rem', color: 'var(--text-secondary)' }}>
                            {workoutPlan.tips.map((tip, index) => (
                                <li key={index} style={{ marginBottom: '0.5rem' }}>{tip}</li>
                            ))}
                        </ul>
                    </Card>
                )}
            </div>
        </div>
    );
};

export default WorkoutPlan;
