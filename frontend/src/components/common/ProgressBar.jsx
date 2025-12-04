import { motion } from 'framer-motion';

const ProgressBar = ({ progress = 0, showPercentage = true, className = '' }) => {
    // Ensure progress is between 0 and 100
    const normalizedProgress = Math.min(Math.max(progress, 0), 100);

    return (
        <div className={className}>
            <div className="progress-bar">
                <motion.div
                    className="progress-bar-fill"
                    initial={{ width: 0 }}
                    animate={{ width: `${normalizedProgress}%` }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                />
            </div>
            {showPercentage && (
                <div style={{
                    marginTop: '0.5rem',
                    fontSize: '0.875rem',
                    color: 'var(--text-secondary)',
                    textAlign: 'right'
                }}>
                    {normalizedProgress}%
                </div>
            )}
        </div>
    );
};

export default ProgressBar;
