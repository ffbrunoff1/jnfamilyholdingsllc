import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Smartphone, Monitor, Code, Settings, Rocket, Check, Users, Star } from 'lucide-react'

export default function ServicesPage() {
  const services = [
    {
      icon: Smartphone,
      title: 'Mobile App Development',
      description: 'Create powerful, user-friendly mobile applications for iOS and Android platforms using the latest technologies and frameworks.',
      features: [
        'Native iOS Development (Swift, Objective-C)',
        'Native Android Development (Kotlin, Java)',
        'Cross-Platform Solutions (React Native, Flutter)',
        'Progressive Web Apps (PWA)',
        'Mobile UI/UX Design',
        'App Store Optimization',
        'Performance Optimization',
        'Push Notifications Integration',
        'In-App Purchases & Monetization',
        'Analytics & Crash Reporting'
      ],
      technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase'],
      startingPrice: 'Starting at $5,000',
      timeline: '4-12 weeks',
      gradient: 'from-primary-500 to-primary-600',
      bgGradient: 'from-primary-50 to-primary-100'
    },
    {
      icon: Monitor,
      title: 'Web Development',
      description: 'Build responsive, scalable web applications and websites that deliver exceptional user experiences across all devices.',
      features: [
        'Responsive Web Design',
        'Single Page Applications (SPA)',
        'E-commerce Platforms',
        'Content Management Systems',
        'API Development & Integration',
        'Database Design & Optimization',
        'SEO Optimization',
        'Performance Optimization',
        'Security Implementation',
        'Maintenance & Support'
      ],
      technologies: ['React', 'Next.js', 'Node.js', 'MongoDB', 'PostgreSQL'],
      startingPrice: 'Starting at $3,000',
      timeline: '3-10 weeks',
      gradient: 'from-accent-500 to-accent-600',
      bgGradient: 'from-accent-50 to-accent-100'
    },
    {
      icon: Code,
      title: 'Custom Software Solutions',
      description: 'Develop tailored software solutions that address your specific business needs and streamline your operations.',
      features: [
        'Enterprise Software Development',
        'Business Process Automation',
        'Data Management Systems',
        'Integration Solutions',
        'Legacy System Modernization',
        'Cloud Migration Services',
        'Microservices Architecture',
        'API Development',
        'Third-party Integrations',
        'Custom Reporting & Analytics'
      ],
      technologies: ['Python', 'Java', 'C#', 'Docker', 'Kubernetes'],
      startingPrice: 'Starting at $8,000',
      timeline: '6-16 weeks',
      gradient: 'from-secondary-600 to-secondary-700',
      bgGradient: 'from-secondary-50 to-secondary-100'
    },
    {
      icon: Settings,
      title: 'Technology Consulting',
      description: 'Get expert guidance on technology strategy, architecture decisions, and digital transformation initiatives.',
      features: [
        'Technology Strategy Planning',
        'Architecture Design & Review',
        'Code Review & Quality Assurance',
        'Performance Auditing',
        'Security Assessment',
        'Digital Transformation Strategy',
        'Technology Stack Selection',
        'Team Training & Mentoring',
        'Project Management',
        'Technical Due Diligence'
      ],
      technologies: ['Various based on needs', 'Cloud Platforms', 'DevOps Tools'],
      startingPrice: 'Starting at $150/hour',
      timeline: 'Flexible',
      gradient: 'from-primary-600 to-accent-500',
      bgGradient: 'from-gray-50 to-gray-100'
    }
  ]

  const benefits = [
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Work with experienced developers and designers who understand your business needs.'
    },
    {
      icon: Rocket,
      title: 'Fast Delivery',
      description: 'Agile development process ensures quick turnaround without compromising quality.'
    },
    {
      icon: Settings,
      title: 'Ongoing Support',
      description: '24/7 technical support and maintenance to keep your solutions running smoothly.'
    },
    {
      icon: Star,
      title: 'Quality Assurance',
      description: 'Rigorous testing and quality control processes ensure flawless performance.'
    }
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
              Our Services
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Technology Solutions That
              <span className="gradient-text"> Drive Success</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              From mobile apps to enterprise software, we provide comprehensive technology 
              solutions that help businesses thrive in the digital age.
            </p>
          </motion.div>

          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon
              return (
                <motion.div
                  key={benefit.title}
                  className="floating-card p-6 text-center"
                  whileHover={{ y: -5, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="inline-flex p-3 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 mb-4">
                    <IconComponent className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600 text-sm">{benefit.description}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="space-y-20">
            {services.map((service, index) => {
              const IconComponent = service.icon
              const isEven = index % 2 === 0
              
              return (
                <motion.div
                  key={service.title}
                  className="grid lg:grid-cols-2 gap-12 items-center"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className={isEven ? 'lg:order-1' : 'lg:order-2'}>
                    <div className={`bg-gradient-to-r ${service.bgGradient} rounded-2xl p-8`}>
                      <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${service.gradient} mb-6`}>
                        <IconComponent className="h-8 w-8 text-white" />
                      </div>
                      <h2 className="text-3xl font-bold text-gray-900 mb-4">{service.title}</h2>
                      <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
                      
                      <div className="grid sm:grid-cols-2 gap-4 mb-6">
                        <div className="bg-white rounded-xl p-4">
                          <div className="text-sm font-semibold text-gray-500 mb-1">Starting Price</div>
                          <div className="text-lg font-bold text-primary-600">{service.startingPrice}</div>
                        </div>
                        <div className="bg-white rounded-xl p-4">
                          <div className="text-sm font-semibold text-gray-500 mb-1">Timeline</div>
                          <div className="text-lg font-bold text-primary-600">{service.timeline}</div>
                        </div>
                      </div>

                      <div className="mb-6">
                        <h4 className="font-semibold text-gray-900 mb-3">Technologies:</h4>
                        <div className="flex flex-wrap gap-2">
                          {service.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-3 py-1 bg-white text-primary-600 text-sm font-medium rounded-full border border-primary-200"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className={isEven ? 'lg:order-2' : 'lg:order-1'}>
                    <div className="floating-card p-8">
                      <h3 className="text-xl font-bold text-gray-900 mb-6">What's Included:</h3>
                      <div className="space-y-3">
                        {service.features.map((feature, featureIndex) => (
                          <div key={featureIndex} className="flex items-start space-x-3">
                            <div className={`flex-shrink-0 w-5 h-5 bg-gradient-to-r ${service.gradient} rounded-full flex items-center justify-center mt-0.5`}>
                              <Check className="h-3 w-3 text-white" />
                            </div>
                            <span className="text-gray-700 font-medium">{feature}</span>
                          </div>
                        ))}
                      </div>
                      
                      <div className="mt-8 pt-6 border-t border-gray-100">
                        <Link
                          to="/contact"
                          className="btn-primary w-full text-center"
                        >
                          Get Started with {service.title}
                          <Rocket className="ml-2 h-5 w-5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-r from-secondary-700 to-primary-700">
        <div className="container-custom">
          <motion.div
            className="text-center text-white"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-gray-200 mb-8 max-w-3xl mx-auto">
              Let's discuss your project requirements and create a custom solution 
              that drives growth and success for your business.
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
                to="/about"
                className="inline-flex items-center px-8 py-4 border-2 border-white text-white font-bold rounded-xl hover:bg-white hover:text-primary-600 transition-all duration-300"
              >
                Learn About Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}