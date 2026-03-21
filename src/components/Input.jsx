const Input = ({ 
  label, 
  helperText, 
  value, 
  onChange, 
  type = 'text', 
  className = '', 
  placeholder = '',
  required = false
}) => {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-slate-300">
        {label} {required && <span className="text-red-400">*</span>}
      </label>
      <div className="relative">
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`
            w-full px-5 py-4 bg-white/10 backdrop-blur-sm border-2 border-white/20 
            rounded-2xl text-lg text-white placeholder-slate-400 focus:border-blue-400 
            focus:outline-none focus:ring-2 focus:ring-blue-400/50 transition-all 
            duration-300 hover:border-white/40 ${className}
          `}
        />
        {helperText && (
          <p className="text-xs text-slate-400 mt-1 px-1">{helperText}</p>
        )}
      </div>
    </div>
  )
}

export default Input

