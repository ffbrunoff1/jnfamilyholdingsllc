import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Code, Users, Rocket, Settings, Check, Star } from 'lucide-react'

export default function About() {
  const stats = [
    { number: '50+', label: 'Projects Completed', icon: Code },
    { number: '25+', label: 'Happy Clients', icon: Users },
    { number: '5+', label: 'Years Experience', icon: Star },
    { number: '99%', label: 'Success Rate', icon: Check }
  ]

  const values = [
    {
      icon: Code,
      title: 'Innovation First',
      description: 'We leverage cutting-edge technologies to create solutions that set new industry standards.',
      color: 'from-primary-500 to-primary-600'
    },
    {
      icon: Users,
      title: 'Client-Centric',
      description: 'Your success is our priority. We build lasting partnerships through exceptional service.',
      color: 'from-accent-500 to-accent-600'
    },
    {
      icon: Rocket,
      title: 'Agile Development',
      description: 'Fast, flexible, and efficient development processes that adapt to your evolving needs.',
      color: 'from-secondary-600 to-secondary-700'
    },
    {
      icon: Settings,
      title: 'Quality Assurance',
      description: 'Rigorous testing and quality control ensure flawless performance across all platforms.',
      color: 'from-primary-600 to-accent-500'
    }
  ]

  return (
    <section id="about" className="section-padding bg-gradient-to-b from-white to-gray-50">
      <div className="container-custom">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-4 py-2 bg-primary-100 text-primary-800 rounded-full text-sm font-semibold mb-4">
            About J.N Family Holdings LLC
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Pioneering the Future of
            <span className="gradient-text"> Digital Innovation</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Based in Sheridan, Wyoming, we're a forward-thinking technology company dedicated to 
            transforming businesses through innovative app development and cutting-edge digital solutions.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary-400 to-accent-400 rounded-2xl blur-lg opacity-20"></div>
              <div className="relative bg-white rounded-2xl p-8 shadow-2xl border border-gray-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  To empower businesses and entrepreneurs with innovative technology solutions that drive growth, 
                  enhance user experiences, and create lasting competitive advantages in the digital marketplace.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {stats.map((stat, index) => {
                    const IconComponent = stat.icon
                    return (
                      <motion.div
                        key={stat.label}
                        className="text-center p-4 bg-gray-50 rounded-xl"
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.2 }}
                      >
                        <IconComponent className="h-6 w-6 text-primary-600 mx-auto mb-2" />
                        <div className="text-2xl font-bold text-gray-900">{stat.number}</div>
                        <div className="text-sm text-gray-600">{stat.label}</div>
                      </motion.div>
                    )
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Why Choose Us?</h3>
            <div className="space-y-6">
              {[
                'Expert team with extensive industry experience',
                'Cutting-edge technology stack and tools',
                'Agile development methodology',
                'Comprehensive project management',
                '24/7 technical support and maintenance',
                'Scalable solutions that grow with your business'
              ].map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-center space-x-3"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center">
                    <Check className="h-3 w-3 text-white" />
                  </div>
                  <span className="text-gray-700 font-medium">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {values.map((value, index) => {
            const IconComponent = value.icon
            return (
              <motion.div
                key={value.title}
                className="floating-card p-6 text-center group"
                whileHover={{ y: -10, scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${value.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className="h-8 w-8 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h4>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            )
          })}
        </motion.div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-primary-600 to-accent-600 rounded-2xl p-8 md:p-12 text-white">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Transform Your Digital Presence?
            </h3>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Let's collaborate to bring your innovative ideas to life with cutting-edge technology solutions.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center px-8 py-4 bg-white text-primary-600 font-bold rounded-xl hover:bg-gray-100 transition-colors duration-300"
            >
              <span>Start Your Project</span>
              <Rocket className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}