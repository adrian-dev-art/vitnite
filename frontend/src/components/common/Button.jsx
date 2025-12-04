import { motion } from 'framer-motion';

const Button = ({
    children,
    variant = 'primary',
    type = 'button',
    onClick,
    disabled = false,
    loading = false,
    className = '',
    ...props
}) => {
    const baseClass = 'btn';
    const variantClass = `btn-${variant}`;

    return (
        <motion.button
            whileHover={{ scale: disabled || loading ? 1 : 1.02 }}
            whileTap={{ scale: disabled || loading ? 1 : 0.98 }}
            type={type}
            onClick={onClick}
            disabled={disabled || loading}
            className={`${baseClass} ${variantClass} ${className}`}
            style={{ opacity: disabled ? 0.5 : 1 }}
            {...props}
        >
            {loading ? (
                <>
                    <div className="spinner" style={{ width: '20px', height: '20px', borderWidth: '2px' }} />
                    Loading...
                </>
            ) : (
                children
            )}
        </motion.button>
    );
};

export default Button;
