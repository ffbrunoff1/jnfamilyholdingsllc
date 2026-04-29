import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Code, Smartphone } from 'lucide-react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState(null)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navigation = [
    { name: 'Home', href: '/' },
    { 
      name: 'Services',
      href: '/services',
      dropdown: [
        { name: 'Mobile App Development', href: '/services', icon: Smartphone },
        { name: 'Web Development', href: '/services', icon: Code },
        { name: 'Technology Consulting', href: '/technology', icon: Code }
      ]
    },
    { name: 'About', href: '/about' },
    { name: 'Technology', href: '/technology' },
    { name: 'Contact', href: '/contact' }
  ]

  const handleDropdownClick = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index)
  }

  const LogoComponent = () => (
    <motion.div
      className="flex items-center space-x-3"
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.2 }}
    >
      <div className={`relative p-2 rounded-xl transition-all duration-300 ${
        isScrolled 
          ? 'bg-gradient-to-br from-primary-500 to-accent-500 shadow-lg' 
          : 'bg-gradient-to-br from-white to-gray-100 shadow-xl'
      }`}>
        <Code className={`h-8 w-8 transition-colors duration-300 ${
          isScrolled ? 'text-white' : 'text-primary-600'
        }`} />
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent-400 rounded-full animate-pulse"></div>
      </div>
      <div className="flex flex-col">
        <span className={`text-xl font-bold transition-colors duration-300 ${
          isScrolled ? 'text-white' : 'text-gray-900'
        }`}>
          J.N Family Holdings
        </span>
        <span className={`text-xs font-medium transition-colors duration-300 ${
          isScrolled ? 'text-primary-100' : 'text-primary-600'
        }`}>
          LLC
        </span>
      </div>
    </motion.div>
  )

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-gradient-to-r from-primary-600 via-primary-700 to-secondary-800 shadow-2xl backdrop-blur-lg'
          : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="container-custom">
        <nav className="flex items-center justify-between h-20">
          <Link to="/" className="relative z-50">
            <LogoComponent />
          </Link>

          <div className="hidden lg:flex items-center space-x-8">
            {navigation.map((item, index) => (
              <div key={item.name} className="relative">
                {item.dropdown ? (
                  <div className="relative">
                    <button
                      onClick={() => handleDropdownClick(index)}
                      className={`flex items-center space-x-1 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                        location.pathname === item.href
                          ? isScrolled
                            ? 'text-accent-300 bg-white bg-opacity-20'
                            : 'text-primary-600 bg-primary-50'
                          : isScrolled
                          ? 'text-white hover:text-accent-300 hover:bg-white hover:bg-opacity-20'
                          : 'text-gray-700 hover:text-primary-600 hover:bg-primary-50'
                      }`}
                    >
                      <span>{item.name}</span>
                    </button>
                    <AnimatePresence>
                      {activeDropdown === index && (
                        <motion.div
                          initial={{ opacity: 0, y: -10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden"
                          onMouseLeave={() => setActiveDropdown(null)}
                        >
                          {item.dropdown.map((dropItem) => {
                            const IconComponent = dropItem.icon
                            return (
                              <Link
                                key={dropItem.name}
                                to={dropItem.href}
                                className="flex items-center space-x-3 px-4 py-3 text-gray-700 hover:bg-primary-50 hover:text-primary-600 transition-colors duration-200"
                                onClick={() => setActiveDropdown(null)}
                              >
                                <IconComponent className="h-5 w-5" />
                                <span className="font-medium">{dropItem.name}</span>
                              </Link>
                            )
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    to={item.href}
                    className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                      location.pathname === item.href
                        ? isScrolled
                          ? 'text-accent-300 bg-white bg-opacity-20'
                          : 'text-primary-600 bg-primary-50'
                        : isScrolled
                        ? 'text-white hover:text-accent-300 hover:bg-white hover:bg-opacity-20'
                        : 'text-gray-700 hover:text-primary-600 hover:bg-primary-50'
                    }`}
                  >
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </div>

          <div className="hidden lg:block">
            <Link
              to="/contact"
              className={`btn-primary ${isScrolled ? 'bg-accent-500 hover:bg-accent-600' : ''}`}
            >
              Get Started
            </Link>
          </div>

          <motion.button
            className={`lg:hidden relative z-50 p-2 rounded-lg transition-colors duration-300 ${
              isScrolled ? 'text-white' : 'text-gray-900'
            }`}
            onClick={() => setIsOpen(!isOpen)}
            whileTap={{ scale: 0.95 }}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </motion.button>
        </nav>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-gray-200 shadow-xl"
            >
              <div className="px-4 py-6 space-y-4">
                {navigation.map((item) => (
                  <div key={item.name}>
                    {item.dropdown ? (
                      <div>
                        <button
                          onClick={() => handleDropdownClick(item.name)}
                          className="flex items-center justify-between w-full text-left font-medium text-gray-900 hover:text-primary-600 transition-colors duration-200"
                        >
                          {item.name}
                        </button>
                        {activeDropdown === item.name && (
                          <div className="mt-2 ml-4 space-y-2">
                            {item.dropdown.map((dropItem) => {
                              const IconComponent = dropItem.icon
                              return (
                                <Link
                                  key={dropItem.name}
                                  to={dropItem.href}
                                  className="flex items-center space-x-3 py-2 text-gray-600 hover:text-primary-600 transition-colors duration-200"
                                  onClick={() => setIsOpen(false)}
                                >
                                  <IconComponent className="h-4 w-4" />
                                  <span>{dropItem.name}</span>
                                </Link>
                              )
                            })}
                          </div>
                        )}
                      </div>
                    ) : (
                      <Link
                        to={item.href}
                        className="block font-medium text-gray-900 hover:text-primary-600 transition-colors duration-200"
                        onClick={() => setIsOpen(false)}
                      >
                        {item.name}
                      </Link>
                    )}
                  </div>
                ))}
                <Link
                  to="/contact"
                  className="block btn-primary text-center mt-6"
                  onClick={() => setIsOpen(false)}
                >
                  Get Started
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  )
}