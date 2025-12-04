import { motion } from 'framer-motion';
import { Dumbbell, Home, Activity, Zap } from 'lucide-react';
import Card from '../common/Card';

const sportTypes = [
    {
        name: 'GYM',
        icon: Dumbbell,
        description: 'Traditional gym workouts with weights and machines',
        gradient: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)'
    },
    {
        name: 'Sport',
        icon: Activity,
        description: 'Sport-specific training and conditioning',
        gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
    },
    {
        name: 'Home Workout',
        icon: Home,
        description: 'Effective workouts you can do at home',
        gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'
    },
    {
        name: 'Calisthenic',
        icon: Zap,
        description: 'Bodyweight exercises for strength and flexibility',
        gradient: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'
    }
];

const SportTypeSelector = ({ selected, onSelect }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
        >
            <h2 style={{ textAlign: 'center', marginBottom: '2rem' }}>
                Choose Your Training Style
            </h2>

            <div className="card-grid">
                {sportTypes.map((sport, index) => {
                    const Icon = sport.icon;
                    const isSelected = selected === sport.name;

                    return (
                        <motion.div
                            key={sport.name}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card
                                hover={true}
                                onClick={() => onSelect(sport.name)}
                                style={{
                                    cursor: 'pointer',
                                    border: isSelected ? '2px solid var(--accent-primary)' : '1px solid var(--glass-border)',
                                    background: isSelected ? 'var(--glass-bg)' : 'rgba(26, 26, 36, 0.4)',
                                    position: 'relative',
                                    overflow: 'hidden'
                                }}
                            >
                                {/* Background gradient overlay */}
                                <div style={{
                                    position: 'absolute',
                                    top: 0,
                                    right: 0,
                                    width: '100%',
                                    height: '100%',
                                    background: sport.gradient,
                                    opacity: isSelected ? 0.1 : 0.05,
                                    pointerEvents: 'none'
                                }} />

                                <div style={{
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    textAlign: 'center',
                                    gap: '1rem',
                                    position: 'relative'
                                }}>
                                    <motion.div
                                        animate={isSelected ? { scale: 1.1 } : { scale: 1 }}
                                        transition={{ type: 'spring', stiffness: 300 }}
                                        style={{
                                            width: '80px',
                                            height: '80px',
                                            background: sport.gradient,
                                            borderRadius: '50%',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            boxShadow: isSelected ? '0 0 30px rgba(99, 102, 241, 0.5)' : 'var(--shadow-md)'
                                        }}
                                    >
                                        <Icon size={40} />
                                    </motion.div>

                                    <div>
                                        <h3 style={{ marginBottom: '0.5rem' }}>{sport.name}</h3>
                                        <p style={{ fontSize: '0.875rem', marginBottom: 0 }}>
                                            {sport.description}
                                        </p>
                                    </div>

                                    {isSelected && (
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            className="badge badge-primary"
                                            style={{ position: 'absolute', top: '0.5rem', right: '0.5rem' }}
                                        >
                                            Selected
                                        </motion.div>
                                    )}
                                </div>
                            </Card>
                        </motion.div>
                    );
                })}
            </div>
        </motion.div>
    );
};

export default SportTypeSelector;
