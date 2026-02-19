const Input = ({ 
  label, 
  error, 
  icon,
  className = '', 
  required = false,
  ...props 
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-semibold text-dark-800 mb-2">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
            {icon}
          </div>
        )}
        <input
          className={`
            w-full ${icon ? 'pl-12 pr-4' : 'px-4'} py-3.5 rounded-xl border-2
            ${error ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-white'}
            focus:outline-none focus:ring-4
            ${error ? 'focus:ring-red-100 focus:border-red-500' : 'focus:ring-primary-100 focus:border-primary-500'}
            transition-all duration-200
            text-dark-800 placeholder:text-gray-400
            hover:border-gray-300
            ${className}
          `}
          {...props}
        />
      </div>
      {error && (
        <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
          <span className="text-red-500">⚠</span> {error}
        </p>
      )}
    </div>
  );
};

export default Input;
