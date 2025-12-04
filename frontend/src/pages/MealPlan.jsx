import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ChevronDown, ChevronUp } from 'lucide-react';
import { useFitness } from '../context/FitnessContext';
import Card from '../components/common/Card';
import Button from '../components/common/Button';

const MealPlan = () => {
    const navigate = useNavigate();
    const { fetchMealPlan, mealPlan } = useFitness();
    const [loading, setLoading] = useState(true);
    const [selectedDay, setSelectedDay] = useState(0);
    const [expandedMeals, setExpandedMeals] = useState({});

    useEffect(() => {
        const loadPlan = async () => {
            await fetchMealPlan();
            setLoading(false);
        };
        loadPlan();
    }, []);

    const toggleMeal = (mealIndex) => {
        setExpandedMeals(prev => ({
            ...prev,
            [mealIndex]: !prev[mealIndex]
        }));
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

    if (!mealPlan) {
        return (
            <div className="container" style={{ padding: '3rem 1rem', textAlign: 'center' }}>
                <h2>No meal plan found</h2>
                <p>Complete your fitness profile to generate a personalized plan</p>
                <Button onClick={() => navigate('/onboarding')}>
                    Start Onboarding
                </Button>
            </div>
        );
    }

    const currentDay = mealPlan.schedule[selectedDay];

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
                    <h1>Your Meal Plan</h1>
                    <p style={{ marginBottom: 0 }}>Week {mealPlan.weekNumber} - Fuel your body right</p>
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
                        {mealPlan.schedule.map((day, index) => (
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

                {/* Current Day Meals */}
                {currentDay && (
                    <motion.div
                        key={selectedDay}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        {/* Daily Totals */}
                        <Card style={{ marginBottom: '2rem' }}>
                            <h3 style={{ marginBottom: '1rem' }}>Daily Nutrition Summary</h3>
                            <div style={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
                                gap: '1rem'
                            }}>
                                <div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>
                                        Total Calories
                                    </div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent-primary)' }}>
                                        {currentDay.totalCalories || 'N/A'}
                                    </div>
                                </div>
                                <div>
                                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>
                                        Total Protein
                                    </div>
                                    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent-success)' }}>
                                        {currentDay.totalProtein}g
                                    </div>
                                </div>
                            </div>
                        </Card>

                        {/* Meals */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            {currentDay.meals?.map((meal, mealIndex) => (
                                <Card key={mealIndex} hover={false}>
                                    <div
                                        onClick={() => toggleMeal(mealIndex)}
                                        style={{ cursor: 'pointer', userSelect: 'none' }}
                                    >
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <span className="badge badge-primary" style={{ marginBottom: '0.5rem' }}>
                                                    {meal.type}
                                                </span>
                                                <h4 style={{ marginBottom: '0.5rem' }}>{meal.title}</h4>
                                                <div style={{
                                                    fontSize: '0.875rem',
                                                    color: 'var(--text-secondary)',
                                                    display: 'flex',
                                                    gap: '1rem',
                                                    flexWrap: 'wrap'
                                                }}>
                                                    {meal.calories && <span>🔥 {meal.calories} cal</span>}
                                                    {meal.protein && <span>💪 {meal.protein}g protein</span>}
                                                    {meal.prepTime && <span>⏱️ {meal.prepTime}</span>}
                                                </div>
                                            </div>
                                            {expandedMeals[mealIndex] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                                        </div>
                                    </div>

                                    {expandedMeals[mealIndex] && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            style={{
                                                marginTop: '1.5rem',
                                                paddingTop: '1.5rem',
                                                borderTop: '1px solid var(--border-color)'
                                            }}
                                        >
                                            {meal.ingredients && meal.ingredients.length > 0 && (
                                                <div style={{ marginBottom: '1rem' }}>
                                                    <h5 style={{ marginBottom: '0.5rem' }}>Ingredients:</h5>
                                                    <ul style={{ margin: 0, paddingLeft: '1.5rem', color: 'var(--text-secondary)' }}>
                                                        {meal.ingredients.map((ingredient, idx) => (
                                                            <li key={idx}>{ingredient}</li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}

                                            {meal.instructions && (
                                                <div>
                                                    <h5 style={{ marginBottom: '0.5rem' }}>Instructions:</h5>
                                                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: 0 }}>
                                                        {meal.instructions}
                                                    </p>
                                                </div>
                                            )}

                                            {(meal.carbs !== undefined || meal.fats !== undefined) && (
                                                <div style={{
                                                    display: 'flex',
                                                    gap: '1rem',
                                                    marginTop: '1rem',
                                                    fontSize: '0.875rem',
                                                    color: 'var(--text-secondary)'
                                                }}>
                                                    {meal.carbs !== undefined && <span>Carbs: {meal.carbs}g</span>}
                                                    {meal.fats !== undefined && <span>Fats: {meal.fats}g</span>}
                                                </div>
                                            )}
                                        </motion.div>
                                    )}
                                </Card>
                            ))}
                        </div>
                    </motion.div>
                )}

                {/* Nutrition Tips */}
                {mealPlan.nutritionTips && mealPlan.nutritionTips.length > 0 && (
                    <Card style={{ marginTop: '2rem' }}>
                        <h3 style={{ marginBottom: '1rem' }}>🥗 Nutrition Tips</h3>
                        <ul style={{ margin: 0, paddingLeft: '1.5rem', color: 'var(--text-secondary)' }}>
                            {mealPlan.nutritionTips.map((tip, index) => (
                                <li key={index} style={{ marginBottom: '0.5rem' }}>{tip}</li>
                            ))}
                        </ul>
                    </Card>
                )}
            </div>
        </div>
    );
};

export default MealPlan;
