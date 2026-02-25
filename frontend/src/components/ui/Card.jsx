import { motion } from 'framer-motion';

const Card = ({ children, className = "", hover = false, ...props }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={hover ? { y: -5, transition: { duration: 0.2 } } : {}}
            className={`bg-white rounded-2xl border border-slate-100 shadow-premium overflow-hidden ${className}`}
            {...props}
        >
            {children}
        </motion.div>
    );
};

export default Card;
