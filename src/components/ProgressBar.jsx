const ProgressBar = ({ current, total, className = '' }) => {
  const progress = (current / total) * 100

  return (
    <div className={`w-full bg-white/10 backdrop-blur-sm rounded-full h-3 ${className}`}>
      <div 
        className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full shadow-lg transition-all duration-500 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}

export default ProgressBar

