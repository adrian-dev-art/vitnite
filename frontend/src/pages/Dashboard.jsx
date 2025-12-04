import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    Flame,
    Trophy,
    Target,
    Calendar,
    Utensils,
    Dumbbell,
    LogOut,
    User
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useFitness } from '../context/FitnessContext';
import Card from '../components/common/Card';
import LevelIndicator from '../components/common/LevelIndicator';
import StatsCard from '../components/dashboard/StatsCard';
import AchievementBadge from '../components/dashboard/AchievementBadge';
import Button from '../components/common/Button';

const Dashboard = () => {
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const { fetchWorkoutPlan, fetchMealPlan, workoutPlan, mealPlan } = useFitness();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            await Promise.all([fetchWorkoutPlan(), fetchMealPlan()]);
            setLoading(false);
        };
        loadData();
    }, []);

    const handleLogout = () => {
        logout();
        navigate('/login');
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

    const todayWorkout = workoutPlan?.schedule?.[new Date().getDay()] || null;

    return (
        <div style={{ minHeight: '100vh', paddingBottom: '3rem' }}>
            {/* Header */}
            <div style={{
                background: 'var(--bg-secondary)',
                borderBottom: '1px solid var(--border-color)',
                padding: '1.5rem 0',
                marginBottom: '3rem'
            }}>
                <div className="container" style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <div className="flex items-center gap-3">
                        <div style={{
                            width: '50px',
                            height: '50px',
                            background: 'var(--gradient-primary)',
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1.5rem',
                            fontWeight: 'bold'
                        }}>
                            {user?.name?.[0]?.toUpperCase() || 'U'}
                        </div>
                        <div>
                            <h2 style={{ marginBottom: 0 }}>Welcome back, {user?.name}!</h2>
                            <p style={{ marginBottom: 0, fontSize: '0.875rem' }}>
                                Let's crush your goals today 💪
                            </p>
                        </div>
                    </div>

                    <Button variant="secondary" onClick={handleLogout}>
                        <LogOut size={18} />
                        Logout
                    </Button>
                </div>
            </div>

            <div className="container">
                {/* Stats Overview */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                    <StatsCard
                        icon={<LevelIndicator level={user?.level || 1} xp={user?.xp || 0} size={80} />}
                        label="Current Level"
                        value={`Level ${user?.level || 1}`}
                        subtitle={`${user?.xp || 0} XP`}
                    />

                    <StatsCard
                        icon={<Flame className="streak-fire" />}
                        label="Current Streak"
                        value={`${user?.streak || 0} days`}
                        subtitle="Keep it going!"
                        gradient="var(--gradient-success)"
                    />

                    <StatsCard
                        icon={<Trophy size={40} />}
                        label="Achievements"
                        value={user?.achievements?.length || 0}
                        subtitle="Badges earned"
                        gradient="var(--gradient-primary)"
                    />
                </div>

                {/* Today's Workout Preview */}
                {todayWorkout && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        style={{ marginBottom: '3rem' }}
                    >
                        <h2 style={{ marginBottom: '1.5rem' }}>Today's Workout</h2>
                        <Card>
                            <div className="flex justify-between items-center" style={{ marginBottom: '1.5rem' }}>
                                <div>
                                    <h3 style={{ marginBottom: '0.5rem' }}>{todayWorkout.day}</h3>
                                    <p style={{ marginBottom: 0 }}>Focus: {todayWorkout.focus}</p>
                                </div>
                                <Button onClick={() => navigate('/workout')}>
                                    <Dumbbell size={20} />
                                    Start Workout
                                </Button>
                            </div>

                            <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                                {todayWorkout.exercises?.length || 0} exercises planned
                            </div>
                        </Card>
                    </motion.div>
                )}

                {/* Quick Actions */}
                <div style={{ marginBottom: '3rem' }}>
                    <h2 style={{ marginBottom: '1.5rem' }}>Quick Actions</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                        <Card
                            hover={true}
                            onClick={() => navigate('/workout')}
                            style={{ cursor: 'pointer', textAlign: 'center' }}
                        >
                            <Dumbbell size={40} style={{ margin: '0 auto 1rem' }} />
                            <h4 style={{ marginBottom: '0.5rem' }}>Workout Plan</h4>
                            <p style={{ fontSize: '0.875rem', marginBottom: 0 }}>
                                View your weekly schedule
                            </p>
                        </Card>

                        <Card
                            hover={true}
                            onClick={() => navigate('/meals')}
                            style={{ cursor: 'pointer', textAlign: 'center' }}
                        >
                            <Utensils size={40} style={{ margin: '0 auto 1rem' }} />
                            <h4 style={{ marginBottom: '0.5rem' }}>Meal Plan</h4>
                            <p style={{ fontSize: '0.875rem', marginBottom: 0 }}>
                                Check your nutrition
                            </p>
                        </Card>

                        <Card
                            hover={true}
                            onClick={() => navigate('/onboarding')}
                            style={{ cursor: 'pointer', textAlign: 'center' }}
                        >
                            <Target size={40} style={{ margin: '0 auto 1rem' }} />
                            <h4 style={{ marginBottom: '0.5rem' }}>Update Goals</h4>
                            <p style={{ fontSize: '0.875rem', marginBottom: 0 }}>
                                Regenerate your plan
                            </p>
                        </Card>
                    </div>
                </div>

                {/* Achievements */}
                {user?.achievements && user.achievements.length > 0 && (
                    <div>
                        <h2 style={{ marginBottom: '1.5rem' }}>Your Achievements</h2>
                        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                            {user.achievements.map((achievement, index) => (
                                <AchievementBadge key={index} title={achievement} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
