import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react';
import Card from '../common/Card';

const ExerciseCard = ({ exercise, onComplete }) => {
    const [isCompleted, setIsCompleted] = useState(exercise.completed || false);
    const [isExpanded, setIsExpanded] = useState(false);

    const handleToggleComplete = () => {
        const newState = !isCompleted;
        setIsCompleted(newState);
        onComplete(newState);
    };

    return (
        <Card hover={false}>
            <div className="flex items-center gap-3">
                {/* Checkbox */}
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleToggleComplete}
                    style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '50%',
                        border: isCompleted ? 'none' : '2px solid var(--border-color)',
                        background: isCompleted ? 'var(--gradient-success)' : 'transparent',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        transition: 'all var(--transition-normal)'
                    }}
                >
                    {isCompleted && <Check size={24} />}
                </motion.button>

                {/* Exercise Info */}
                <div style={{ flex: 1 }}>
                    <h4 style={{
                        marginBottom: '0.25rem',
                        textDecoration: isCompleted ? 'line-through' : 'none',
                        opacity: isCompleted ? 0.6 : 1
                    }}>
                        {exercise.name}
                    </h4>
                    <div style={{
                        fontSize: '0.875rem',
                        color: 'var(--text-secondary)',
                        display: 'flex',
                        gap: '1rem',
                        flexWrap: 'wrap'
                    }}>
                        {exercise.sets && <span>Sets: {exercise.sets}</span>}
                        {exercise.reps && <span>Reps: {exercise.reps}</span>}
                        {exercise.duration && <span>Duration: {exercise.duration}</span>}
                        {exercise.rest && <span>Rest: {exercise.rest}</span>}
                    </div>
                </div>

                {/* Expand Button */}
                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--text-secondary)',
                        cursor: 'pointer',
                        padding: '0.5rem'
                    }}
                >
                    {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </button>
            </div>

            {/* Expanded Content */}
            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        style={{ overflow: 'hidden' }}
                    >
                        <div style={{
                            marginTop: '1rem',
                            paddingTop: '1rem',
                            borderTop: '1px solid var(--border-color)'
                        }}>
                            {exercise.description && (
                                <p style={{ fontSize: '0.875rem', marginBottom: '1rem' }}>
                                    {exercise.description}
                                </p>
                            )}
                            {exercise.tutorialLink && (
                                <a
                                    href={exercise.tutorialLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        color: 'var(--accent-primary)',
                                        textDecoration: 'none',
                                        fontSize: '0.875rem',
                                        fontWeight: '500'
                                    }}
                                >
                                    <ExternalLink size={16} />
                                    Watch Tutorial
                                </a>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </Card>
    );
};

// Add AnimatePresence import at top
import { AnimatePresence } from 'framer-motion';

export default ExerciseCard;
