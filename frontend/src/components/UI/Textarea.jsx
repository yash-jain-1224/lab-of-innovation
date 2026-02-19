const Textarea = ({ 
  label, 
  error, 
  className = '', 
  required = false,
  rows = 4,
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
      <textarea
        rows={rows}
        className={`
          w-full px-4 py-3.5 rounded-xl border-2
          ${error ? 'border-red-400 bg-red-50' : 'border-gray-200 bg-white'}
          focus:outline-none focus:ring-4
          ${error ? 'focus:ring-red-100 focus:border-red-500' : 'focus:ring-primary-100 focus:border-primary-500'}
          transition-all duration-200 resize-none
          text-dark-800 placeholder:text-gray-400
          hover:border-gray-300
          ${className}
        `}
        {...props}
      />
      {error && (
        <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
          <span className="text-red-500">⚠</span> {error}
        </p>
      )}
    </div>
  );
};

export default Textarea;
