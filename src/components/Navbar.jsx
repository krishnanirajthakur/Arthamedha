import { Link, useLocation } from 'react-router-dom'

const Navbar = () => {
  const location = useLocation()
  
const navItems = [
    { path: '/', label: 'Home' },
    { path: '/dashboard', label: 'Dashboard' },
{ path: '/fire-planner', label: 'Future Plan' },
{ path: '/ai-advisor', label: 'AI Advisor' },
    { path: '/tax', label: 'Tax Help' }
  ]

  return (
    <nav className="glass sticky top-0 z-50 py-4 px-6 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Artha<span className="text-blue-400">medha</span>
        </Link>
        
        <div className="flex space-x-4">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                location.pathname === item.path
                  ? 'bg-white/20 backdrop-blur-sm shadow-lg shadow-white/10'
                  : 'hover:bg-white/10'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default Navbar

