import { motion } from 'framer-motion';

const Card = ({ 
  children, 
  className = '', 
  hover = true,
  gradient = false,
  ...props 
}) => {
  return (
    <motion.div
      whileHover={hover ? { y: -5, boxShadow: '0 25px 50px rgba(0,0,0,0.12)' } : {}}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`
        bg-white rounded-2xl shadow-md hover:shadow-xl 
        border border-gray-100 overflow-hidden
        transition-all duration-300
        p-6
        ${gradient ? 'bg-gradient-to-br from-white via-white to-primary-50/30' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;
