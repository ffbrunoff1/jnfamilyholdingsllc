import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Smartphone, Monitor, Code, Settings, Rocket, Check } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: Smartphone,
      title: 'Mobile App Development',
      description: 'Native iOS and Android applications built with cutting-edge technologies for optimal performance and user experience.',
      features: [
        'Native iOS & Android Development',
        'Cross-platform Solutions',
        'UI/UX Design Excellence',
        'App Store Optimization',
        'Performance Optimization'
      ],
      gradient: 'from-primary-500 to-primary-600',
      bgGradient: 'from-primary-50 to-primary-100'
    },
    {
      icon: Monitor,
      title: 'Web Development',
      description: 'Responsive and scalable web applications using modern frameworks and technologies for maximum impact.',
      features: [
        'Responsive Web Design',
        'Progressive Web Apps',
        'E-commerce Solutions',
        'Content Management Systems',
        'API Development & Integration'
      ],
      gradient: 'from-accent-500 to-accent-600',
      bgGradient: 'from-accent-50 to-accent-100'
    },
    {
      icon: Code,
      title: 'Custom Software Solutions',
      description: 'Tailored software solutions designed to meet your specific business requirements and workflow needs.',
      features: [
        'Enterprise Software Development',
        'Database Design & Management',
        'Cloud Integration',
        'Legacy System Modernization',
        'Third-party Integrations'
      ],
      gradient: 'from-secondary-600 to-secondary-700',
      bgGradient: 'from-secondary-50 to-secondary-100'
    },
    {
      icon: Settings,
      title: 'Technology Consulting',
      description: 'Strategic technology guidance to help you make informed decisions and optimize your digital infrastructure.',
      features: [
        'Technology Stack Selection',
        'Architecture Planning',
        'Performance Auditing',
        'Security Assessment',
        'Digital Transformation Strategy'
      ],
      gradient: 'from-primary-600 to-accent-500',
      bgGradient: 'from-gray-50 to-gray-100'
    }
  ]

  const process = [
    {
      step: '01',
      title: 'Discovery & Planning',
      description: 'We analyze your requirements, goals, and target audience to create a comprehensive project roadmap.'
    },
    {
      step: '02',
      title: 'Design & Prototyping',
      description: 'Our design team creates intuitive interfaces and interactive prototypes for your approval.'
    },
    {
      step: '03',
      title: 'Development & Testing',
      description: 'We build your solution using best practices and conduct thorough testing to ensure quality.'
    },
    {
      step: '04',
      title: 'Launch & Support',
      description: 'We deploy your application and provide ongoing maintenance and support for optimal performance.'
    }
  ]

  return (
    <section id="services" className="section-padding bg-gradient-to-b from-gray-50 to-white">
      <div className="container-custom">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-4 py-2 bg-primary-100 text-primary-800 rounded-full text-sm font-semibold mb-4">
            Our Services
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Comprehensive Technology
            <span className="gradient-text"> Solutions</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            From concept to deployment, we provide end-to-end technology solutions 
            that drive business growth and digital transformation.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-20">
          {services.map((service, index) => {
            const IconComponent = service.icon
            return (
              <motion.div
                key={service.title}
                className="floating-card overflow-hidden"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <div className={`bg-gradient-to-r ${service.bgGradient} p-8`}>
                  <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${service.gradient} mb-4`}>
                    <IconComponent className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
                  
                  <div className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-3">
                        <div className={`flex-shrink-0 w-5 h-5 bg-gradient-to-r ${service.gradient} rounded-full flex items-center justify-center`}>
                          <Check className="h-3 w-3 text-white" />
                        </div>
                        <span className="text-gray-700 font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="p-6 bg-white border-t border-gray-100">
                  <Link
                    to="/contact"
                    className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700 transition-colors duration-300"
                  >
                    Learn More
                    <Rocket className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          className="mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Development Process
            </h3>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A proven methodology that ensures successful project delivery and exceptional results.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <motion.div
                key={step.step}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="relative mb-6">
                  <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-white">{step.step}</span>
                  </div>
                  {index < process.length - 1 && (
                    <div className="hidden lg:block absolute top-8 left-1/2 w-full h-0.5 bg-gradient-to-r from-primary-300 to-accent-300 transform translate-x-8"></div>
                  )}
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h4>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-secondary-700 to-primary-700 rounded-2xl p-8 md:p-12 text-white">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Start Your Next Project?
            </h3>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
              Let's discuss how we can help transform your ideas into powerful digital solutions.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center px-8 py-4 bg-white text-primary-600 font-bold rounded-xl hover:bg-gray-100 transition-colors duration-300"
              >
                Get Free Consultation
                <Rocket className="ml-2 h-5 w-5" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-bold rounded-xl hover:bg-white hover:text-primary-600 transition-all duration-300"
              >
                View All Services
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}