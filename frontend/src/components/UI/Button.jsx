import { motion } from 'framer-motion';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false,
  disabled = false,
  onClick,
  type = 'button',
  className = '',
  ...props 
}) => {
  // Variants that should not have ring offset (used on dark/gradient backgrounds)
  const noOffsetVariants = ['outlineWhite', 'ghostWhite'];
  const hasRingOffset = !noOffsetVariants.includes(variant);
  
  const baseClasses = `
    font-semibold rounded-xl transition-all duration-300 
    inline-flex items-center justify-center gap-2
    focus:outline-none focus:ring-4
    ${hasRingOffset ? 'focus:ring-offset-2' : 'focus:ring-offset-0'}
    disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
    shadow-md hover:shadow-xl
    active:scale-95
  `;
  
  const variants = {
    primary: `
      bg-gradient-to-r from-primary-600 to-primary-700 
      text-white font-bold
      hover:from-primary-700 hover:to-primary-800
      focus:ring-primary-300
      shadow-primary-500/30 hover:shadow-primary-500/50
      border border-primary-600
    `,
    secondary: `
      bg-gradient-to-r from-secondary-600 to-secondary-700
      text-white font-bold
      hover:from-secondary-700 hover:to-secondary-800
      focus:ring-secondary-300
      shadow-secondary-500/30 hover:shadow-secondary-500/50
      border border-secondary-600
    `,
    accent: `
      bg-gradient-to-r from-accent-600 to-accent-700
      text-white font-bold
      hover:from-accent-700 hover:to-accent-800
      focus:ring-accent-300
      shadow-accent-500/30 hover:shadow-accent-500/50
      border border-accent-600
    `,
    outline: `
      border-2 border-primary-600 text-primary-600 bg-white
      hover:bg-primary-600 hover:text-white
      focus:ring-primary-300
      shadow-sm hover:shadow-lg
    `,
    outlineSecondary: `
      border-2 border-secondary-600 text-secondary-600 bg-white
      hover:bg-secondary-600 hover:text-white
      focus:ring-secondary-300
      shadow-sm hover:shadow-lg
    `,
    outlineWhite: `
      border-2 border-white text-white bg-transparent font-bold
      hover:bg-white hover:text-primary-600
      focus:ring-white/30 focus:ring-offset-0
      shadow-white/20 hover:shadow-white/40
      backdrop-blur-sm
    `,
    ghost: `
      text-primary-600 bg-transparent
      hover:bg-primary-50
      focus:ring-primary-300
      shadow-none
    `,
    ghostWhite: `
      text-white bg-transparent font-semibold
      hover:bg-white/10 hover:backdrop-blur-sm
      focus:ring-white/30 focus:ring-offset-0
      shadow-none
    `,
    danger: `
      bg-gradient-to-r from-red-600 to-red-700
      text-white font-bold
      hover:from-red-700 hover:to-red-800
      focus:ring-red-300
      shadow-red-500/30 hover:shadow-red-500/50
      border border-red-600
    `,
    success: `
      bg-gradient-to-r from-green-600 to-green-700
      text-white font-bold
      hover:from-green-700 hover:to-green-800
      focus:ring-green-300
      shadow-green-500/30 hover:shadow-green-500/50
      border border-green-600
    `,
  };

  const sizes = {
    xs: 'px-3 py-1.5 text-xs',
    sm: 'px-4 py-2.5 text-sm',
    md: 'px-6 py-3.5 text-base',
    lg: 'px-8 py-4 text-lg',
    xl: 'px-10 py-5 text-xl',
  };

  const widthClass = fullWidth ? 'w-full' : '';

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02, y: disabled ? 0 : -2 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      onClick={onClick}
      disabled={disabled}
      type={type}
      className={`
        ${baseClasses} 
        ${variants[variant] || variants.primary} 
        ${sizes[size]} 
        ${widthClass} 
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
