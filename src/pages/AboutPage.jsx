import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Code, Users, Rocket, Settings, Check, Star, Map, Mail } from 'lucide-react'

export default function AboutPage() {
  const values = [
    {
      icon: Code,
      title: 'Innovation Excellence',
      description: 'We constantly explore new technologies and methodologies to deliver cutting-edge solutions that give our clients a competitive advantage.',
      color: 'from-primary-500 to-primary-600'
    },
    {
      icon: Users,
      title: 'Client Partnership',
      description: 'We build long-term relationships with our clients, understanding their unique challenges and goals to deliver personalized solutions.',
      color: 'from-accent-500 to-accent-600'
    },
    {
      icon: Rocket,
      title: 'Agile Excellence',
      description: 'Our agile development approach ensures rapid delivery, flexibility, and continuous improvement throughout the project lifecycle.',
      color: 'from-secondary-600 to-secondary-700'
    },
    {
      icon: Settings,
      title: 'Quality Commitment',
      description: 'We maintain the highest standards of quality through rigorous testing, code reviews, and best practice implementations.',
      color: 'from-primary-600 to-accent-500'
    }
  ]

  const stats = [
    { number: '50+', label: 'Successful Projects', description: 'Delivered across various industries' },
    { number: '25+', label: 'Happy Clients', description: 'From startups to enterprises' },
    { number: '5+', label: 'Years Experience', description: 'In cutting-edge development' },
    { number: '99%', label: 'Client Satisfaction', description: 'Based on project feedback' }
  ]

  const timeline = [
    {
      year: '2019',
      title: 'Company Founded',
      description: 'J.N Family Holdings LLC was established in Sheridan, Wyoming, with a vision to transform businesses through innovative technology solutions.'
    },
    {
      year: '2020',
      title: 'Mobile Focus',
      description: 'Expanded into mobile app development, delivering our first native iOS and Android applications for local businesses.'
    },
    {
      year: '2021',
      title: 'Web Excellence',
      description: 'Launched comprehensive web development services, creating responsive and scalable web applications for growing companies.'
    },
    {
      year: '2022',
      title: 'Enterprise Solutions',
      description: 'Began providing custom enterprise software solutions and technology consulting for medium to large businesses.'
    },
    {
      year: '2023',
      title: 'Innovation Leadership',
      description: 'Recognized as a leading technology partner, helping businesses navigate digital transformation with cutting-edge solutions.'
    },
    {
      year: '2024',
      title: 'Future Growth',
      description: 'Continuing to expand our services and expertise while maintaining our commitment to excellence and client success.'
    }
  ]

  const expertise = [
    'Mobile App Development (iOS & Android)',
    'Progressive Web Applications',
    'Custom Software Development',
    'API Design & Integration',
    'Cloud Solutions & Migration',
    'Database Design & Optimization',
    'UI/UX Design Excellence',
    'Technology Consulting',
    'Digital Transformation Strategy',
    'Agile Project Management',
    'Quality Assurance & Testing',
    'DevOps & Deployment'
  ]

  return (
    <div className="pt-20">
      <section className="section-padding bg-gradient-to-br from-primary-50 via-white to-accent-50">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 bg-primary-100 text-primary-800 rounded-full text-sm font-semibold mb-4">
              About J.N Family Holdings LLC
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Pioneering Digital
              <span className="gradient-text"> Innovation</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Based in Sheridan, Wyoming, we're a forward-thinking technology company 
              dedicated to transforming businesses through innovative app development 
              and cutting-edge digital solutions.
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                className="floating-card p-6 text-center"
                whileHover={{ y: -5, scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="text-4xl font-bold text-primary-600 mb-2">{stat.number}</div>
                <div className="text-lg font-semibold text-gray-900 mb-1">{stat.label}</div>
                <div className="text-sm text-gray-600">{stat.description}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                To empower businesses and entrepreneurs with innovative technology solutions 
                that drive growth, enhance user experiences, and create lasting competitive 
                advantages in the digital marketplace.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                We believe that technology should be accessible, powerful, and transformative. 
                Our team is committed to delivering solutions that not only meet current needs 
                but also position our clients for future success.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="flex items-center space-x-3 text-gray-600">
                  <Map className="h-5 w-5 text-primary-600" />
                  <span>Based in Sheridan, WY</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-600">
                  <Mail className="h-5 w-5 text-primary-600" />
                  <a href="mailto:hello@alphaproof.app" className="hover:text-primary-600 transition-colors duration-300">
                    hello@alphaproof.app
                  </a>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-2xl p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Our Expertise</h3>
                <div className="grid grid-cols-1 gap-3">
                  {expertise.map((skill, index) => (
                    <motion.div
                      key={index}
                      className="flex items-center space-x-3"
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.05 }}
                      viewport={{ once: true }}
                    >
                      <div className="flex-shrink-0 w-5 h-5 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center">
                        <Check className="h-3 w-3 text-white" />
                      </div>
                      <span className="text-gray-700 font-medium">{skill}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            className="mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                These fundamental principles guide every decision we make and every solution we deliver.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => {
                const IconComponent = value.icon
                return (
                  <motion.div
                    key={value.title}
                    className="floating-card p-8 text-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ y: -10, scale: 1.05 }}
                  >
                    <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${value.color} mb-4`}>
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{value.description}</p>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          <motion.div
            className="mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Journey</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                From humble beginnings to becoming a trusted technology partner, 
                here's our story of growth and innovation.
              </p>
            </div>

            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-primary-400 to-accent-400"></div>
              
              <div className="space-y-12">
                {timeline.map((item, index) => (
                  <motion.div
                    key={item.year}
                    className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                      <div className="floating-card p-6">
                        <div className="text-2xl font-bold text-primary-600 mb-2">{item.year}</div>
                        <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                        <p className="text-gray-600 leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                    
                    <div className="flex-shrink-0 w-4 h-4 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full border-4 border-white shadow-lg"></div>
                    
                    <div className="w-1/2"></div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-600">
        <div className="container-custom">
          <motion.div
            className="text-center text-white"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Work Together?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-3xl mx-auto">
              Let's collaborate to bring your innovative ideas to life with cutting-edge 
              technology solutions that drive real business results.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center px-8 py-4 bg-white text-primary-600 font-bold rounded-xl hover:bg-gray-100 transition-colors duration-300"
              >
                Start Your Project
                <Rocket className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-bold rounded-xl hover:bg-white hover:text-primary-600 transition-all duration-300"
              >
                View Our Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}