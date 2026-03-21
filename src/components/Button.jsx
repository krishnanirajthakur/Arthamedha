const Button = ({ children, onClick, variant = 'primary', className = '', disabled = false, fullWidth = false }) => {
  const baseClasses = 'px-8 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg focus:outline-none focus:ring-4 focus:ring-white/30 animate-fade-in'
  
  const variants = {
    primary: 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-blue-500/25 hover:shadow-blue-500/40',
    secondary: 'bg-white/10 backdrop-blur-sm border-2 border-white/20 text-white hover:bg-white/20 hover:border-white/40',
    danger: 'bg-red-500 hover:bg-red-600 text-white shadow-red-500/25 hover:shadow-red-500/40'
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        ${baseClasses} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
      `}
    >
      {children}
    </button>
  )
}

export default Button

