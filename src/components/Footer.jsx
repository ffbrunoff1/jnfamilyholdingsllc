import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Code, Mail, Map, Rocket } from 'lucide-react'

export default function Footer() {
  const footerLinks = {
    company: [
      { name: 'About Us', href: '/about' },
      { name: 'Services', href: '/services' },
      { name: 'Technology', href: '/technology' },
      { name: 'Contact', href: '/contact' }
    ],
    services: [
      { name: 'Mobile App Development', href: '/services' },
      { name: 'Web Development', href: '/services' },
      { name: 'Custom Software', href: '/services' },
      { name: 'Technology Consulting', href: '/technology' }
    ],
    support: [
      { name: 'Documentation', href: '#' },
      { name: 'Help Center', href: '#' },
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' }
    ]
  }

  const LogoComponent = () => (
    <motion.div
      className="flex items-center space-x-3"
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.2 }}
    >
      <div className="relative p-3 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 shadow-lg">
        <Code className="h-8 w-8 text-white" />
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent-400 rounded-full animate-pulse"></div>
      </div>
      <div className="flex flex-col">
        <span className="text-xl font-bold text-white">
          J.N Family Holdings
        </span>
        <span className="text-xs font-medium text-primary-200">
          LLC
        </span>
      </div>
    </motion.div>
  )

  return (
    <footer className="bg-gradient-to-br from-secondary-900 via-primary-900 to-secondary-800 text-white pb-20">
      <div className="container-custom">
        <div className="grid lg:grid-cols-4 gap-12 py-16">
          <motion.div
            className="lg:col-span-1"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <LogoComponent />
            <p className="text-gray-300 mt-6 leading-relaxed">
              Transforming innovative ideas into powerful digital solutions. 
              Based in Sheridan, WY, we specialize in cutting-edge app development 
              and technology consulting.
            </p>
            
            <div className="mt-8 space-y-4">
              <div className="flex items-center space-x-3 text-gray-300">
                <Mail className="h-5 w-5 text-primary-400" />
                <a 
                  href="mailto:hello@alphaproof.app"
                  className="hover:text-primary-300 transition-colors duration-300"
                >
                  hello@alphaproof.app
                </a>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <Map className="h-5 w-5 text-primary-400" />
                <span>Sheridan, WY</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-bold text-white mb-6">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-300 hover:text-primary-300 transition-colors duration-300 font-medium"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-bold text-white mb-6">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-300 hover:text-primary-300 transition-colors duration-300 font-medium"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="text-lg font-bold text-white mb-6">Support</h3>
            <ul className="space-y-3 mb-8">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-300 hover:text-primary-300 transition-colors duration-300 font-medium"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            
            <div className="bg-gradient-to-r from-primary-600 to-accent-600 rounded-xl p-6">
              <h4 className="font-bold text-white mb-2">Ready to Start?</h4>
              <p className="text-primary-100 text-sm mb-4">
                Let's discuss your next project today.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center px-4 py-2 bg-white text-primary-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-300 text-sm"
              >
                Get Started
                <Rocket className="ml-2 h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2024 J.N Family Holdings LLC. All rights reserved.
          </div>
          <div className="text-gray-400 text-sm">
            Created with <em><a href="https://papum.ai" target="_blank" rel="noopener noreferrer" className="text-primary-300 hover:text-primary-200 transition-colors duration-300">Papum</a></em>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}