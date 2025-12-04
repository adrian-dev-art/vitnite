import { motion } from 'framer-motion';

const Card = ({ children, className = '', hover = true, ...props }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={hover ? { y: -4 } : {}}
            className={`glass-card ${className}`}
            {...props}
        >
            {children}
        </motion.div>
    );
};

export default Card;
