import { motion } from 'framer-motion';

const LevelIndicator = ({ level = 1, xp = 0, size = 100 }) => {
    // Calculate XP progress (100 XP per level)
    const xpForCurrentLevel = (level - 1) * 100;
    const xpForNextLevel = level * 100;
    const currentLevelXP = xp - xpForCurrentLevel;
    const xpNeeded = xpForNextLevel - xpForCurrentLevel;
    const progress = (currentLevelXP / xpNeeded) * 100;

    const radius = (size - 16) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (progress / 100) * circumference;

    return (
        <div className="level-circle" style={{ width: size, height: size, position: 'relative' }}>
            <svg width={size} height={size}>
                <defs>
                    <linearGradient id="levelGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#6366f1" />
                        <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                </defs>
                <circle
                    className="level-circle-bg"
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                />
                <motion.circle
                    className="level-circle-progress"
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset: offset }}
                    transition={{ duration: 1, ease: "easeOut" }}
                />
            </svg>
            <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                textAlign: 'center'
            }}>
                <div style={{ fontSize: size / 4, fontWeight: 'bold' }}>{level}</div>
                <div style={{ fontSize: size / 8, color: 'var(--text-secondary)' }}>LEVEL</div>
            </div>
        </div>
    );
};

export default LevelIndicator;
