import { motion } from 'framer-motion';
import Card from '../common/Card';

const StatsCard = ({ icon, label, value, subtitle, gradient }) => {
    return (
        <Card hover={false}>
            <div className="flex items-center gap-4">
                <div style={{
                    minWidth: '80px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}>
                    {icon}
                </div>
                <div style={{ flex: 1 }}>
                    <div style={{
                        fontSize: '0.75rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.5px',
                        color: 'var(--text-secondary)',
                        marginBottom: '0.25rem'
                    }}>
                        {label}
                    </div>
                    <div style={{
                        fontSize: '1.75rem',
                        fontWeight: 'bold',
                        background: gradient || 'var(--gradient-primary)',
                        backgroundClip: 'text',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        marginBottom: '0.25rem'
                    }}>
                        {value}
                    </div>
                    {subtitle && (
                        <div style={{
                            fontSize: '0.75rem',
                            color: 'var(--text-muted)'
                        }}>
                            {subtitle}
                        </div>
                    )}
                </div>
            </div>
        </Card>
    );
};

export default StatsCard;
