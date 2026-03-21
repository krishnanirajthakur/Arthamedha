const Card = ({ children, className = '', title }) => {
  return (
    <div className={`glass p-8 rounded-3xl max-w-md w-full ${className}`}>
      {title && (
        <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          {title}
        </h3>
      )}
      {children}
    </div>
  )
}

export default Card

