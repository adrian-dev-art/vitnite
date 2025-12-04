import { motion } from 'framer-motion';
import { Award } from 'lucide-react';

const AchievementBadge = ({ title, locked = false }) => {
    return (
        <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className={`achievement-badge ${locked ? 'locked' : ''}`}
            title={title}
        >
            <Award size={32} />
            {!locked && (
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                    style={{
                        position: 'absolute',
                        top: '-5px',
                        right: '-5px',
                        width: '20px',
                        height: '20px',
                        background: 'var(--accent-success)',
                        borderRadius: '50%',
                        border: '2px solid var(--bg-primary)'
                    }}
                />
            )}
        </motion.div>
    );
};

export default AchievementBadge;
