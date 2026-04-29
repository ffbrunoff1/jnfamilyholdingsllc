import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Code, Monitor, Smartphone, Settings, Rocket, Check, Star } from 'lucide-react'

export default function TechnologyPage() {
  const technologies = [
    {
      category: 'Frontend Development',
      icon: Monitor,
      technologies: [
        { name: 'React', level: 95, description: 'Component-based UI library for building interactive interfaces' },
        { name: 'Next.js', level: 90, description: 'Full-stack React framework with SSR and static generation' },
        { name: 'TypeScript', level: 85, description: 'Typed JavaScript for better code quality and maintainability' },
        { name: 'Tailwind CSS', level: 92, description: 'Utility-first CSS framework for rapid styling' },
        { name: 'Vue.js', level: 80, description: 'Progressive framework for building user interfaces' }
      ],
      gradient: 'from-primary-500 to-primary-600'
    },
    {
      category: 'Mobile Development',
      icon: Smartphone,
      technologies: [
        { name: 'React Native', level: 92, description: 'Cross-platform mobile development with native performance' },
        { name: 'Flutter', level: 88, description: 'Google\'s UI toolkit for natively compiled applications' },
        { name: 'Swift', level: 85, description: 'Native iOS development with modern Swift language' },
        { name: 'Kotlin', level: 82, description: 'Modern programming language for Android development' },
        { name: 'Xamarin', level: 75, description: 'Microsoft\'s cross-platform mobile development framework' }
      ],
      gradient: 'from-accent-500 to-accent-600'
    },
    {
      category: 'Backend Development',
      icon: Code,
      technologies: [
        { name: 'Node.js', level: 93, description: 'JavaScript runtime for server-side development' },
        { name: 'Python', level: 88, description: 'Versatile language for web development and data processing' },
        { name: 'Java', level: 85, description: 'Enterprise-grade platform for scalable applications' },
        { name: 'C#/.NET', level: 80, description: 'Microsoft\'s framework for enterprise applications' },
        { name: 'Go', level: 78, description: 'Fast, statically typed language for high-performance services' }
      ],
      gradient: 'from-secondary-600 to-secondary-700'
    },
    {
      category: 'Cloud & DevOps',
      icon: Settings,
      technologies: [
        { name: 'AWS', level: 90, description: 'Amazon Web Services for cloud infrastructure and services' },
        { name: 'Docker', level: 87, description: 'Containerization platform for consistent deployments' },
        { name: 'Kubernetes', level: 82, description: 'Container orchestration for scalable applications' },
        { name: 'CI/CD', level: 85, description: 'Continuous integration and deployment pipelines' },
        { name: 'MongoDB', level: 88, description: 'NoSQL database for flexible data storage' }
      ],
      gradient: 'from-primary-600 to-accent-500'
    }
  ]

  const methodologies = [
    {
      title: 'Agile Development',
      description: 'Iterative development approach with regular client feedback and rapid delivery cycles.',
      benefits: ['Faster time to market', 'Flexible requirements', 'Regular client updates', 'Risk mitigation']
    },
    {
      title: 'DevOps Integration',
      description: 'Streamlined development and operations for efficient deployment and maintenance.',
      benefits: ['Automated testing', 'Continuous deployment', 'Infrastructure as code', 'Monitoring & alerts']
    },
    {
      title: 'Quality Assurance',
      description: 'Comprehensive testing strategies to ensure robust and reliable applications.',
      benefits: ['Unit & integration testing', 'Performance testing', 'Security auditing', 'Cross-platform compatibility']
    },
    {
      title: 'User-Centric Design',
      description: 'Design thinking approach focused on creating exceptional user experiences.',
      benefits: ['User research & personas', 'Wireframing & prototyping', 'Usability testing', 'Accessibility compliance']
    }
  ]

  const consultingServices = [
    {
      title: 'Technology Strategy',
      description: 'Strategic planning and roadmap development for digital transformation initiatives.',
      deliverables: ['Technology assessment', 'Strategic roadmap', 'Architecture planning', 'ROI analysis']
    },
    {
      title: 'Code Review & Audit',
      description: 'Comprehensive analysis of existing codebases for quality, security, and performance.',
      deliverables: ['Code quality analysis', 'Security vulnerability assessment', 'Performance optimization', 'Best practices recommendations']
    },
    {
      title: 'Architecture Design',
      description: 'Scalable and maintainable system architecture design for complex applications.',
      deliverables: ['System architecture diagrams', 'Database design', 'API specifications', 'Scalability planning']
    },
    {
      title: 'Team Training',
      description: 'Upskilling your development team with modern technologies and best practices.',
      deliverables: ['Custom training programs', 'Hands-on workshops', 'Code mentoring', 'Knowledge transfer sessions']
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
              Technology & Consulting
            </span>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Cutting-Edge Technology
              <span className="gradient-text"> Stack</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We leverage the latest technologies and proven methodologies to deliver 
              scalable, secure, and high-performance solutions that drive business success.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Technology Expertise</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We stay at the forefront of technology to provide you with modern, 
              efficient, and future-proof solutions.
            </p>
          </motion.div>

          <div className="space-y-16">
            {technologies.map((category, categoryIndex) => {
              const IconComponent = category.icon
              return (
                <motion.div
                  key={category.category}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
                  viewport={{ once: true }}
                >
                  <div className="floating-card overflow-hidden">
                    <div className={`bg-gradient-to-r ${category.gradient} p-6`}>
                      <div className="flex items-center space-x-4">
                        <div className="p-3 bg-white bg-opacity-20 rounded-xl">
                          <IconComponent className="h-8 w-8 text-white" />
                        </div>
                        <h3 className="text-2xl font-bold text-white">{category.category}</h3>
                      </div>
                    </div>
                    
                    <div className="p-8">
                      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {category.technologies.map((tech, techIndex) => (
                          <motion.div
                            key={tech.name}
                            className="bg-gray-50 rounded-xl p-6"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4, delay: techIndex * 0.05 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -2 }}
                          >
                            <div className="flex items-center justify-between mb-3">
                              <h4 className="text-lg font-bold text-gray-900">{tech.name}</h4>
                              <div className="flex items-center space-x-1">
                                <Star className="h-4 w-4 text-yellow-400 fill-current" />
                                <span className="text-sm font-semibold text-gray-600">{tech.level}%</span>
                              </div>
                            </div>
                            
                            <div className="mb-3">
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <motion.div
                                  className={`bg-gradient-to-r ${category.gradient} h-2 rounded-full`}
                                  initial={{ width: 0 }}
                                  whileInView={{ width: `${tech.level}%` }}
                                  transition={{ duration: 1, delay: techIndex * 0.1 }}
                                  viewport={{ once: true }}
                                ></motion.div>
                              </div>
                            </div>
                            
                            <p className="text-gray-600 text-sm leading-relaxed">{tech.description}</p>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-b from-gray-50 to-white">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Development Methodologies</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our proven approaches ensure efficient development processes and successful project outcomes.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {methodologies.map((methodology, index) => (
              <motion.div
                key={methodology.title}
                className="floating-card p-8"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">{methodology.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{methodology.description}</p>
                
                <div className="space-y-3">
                  {methodology.benefits.map((benefit, benefitIndex) => (
                    <div key={benefitIndex} className="flex items-center space-x-3">
                      <div className="flex-shrink-0 w-5 h-5 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center">
                        <Check className="h-3 w-3 text-white" />
                      </div>
                      <span className="text-gray-700 font-medium">{benefit}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Technology Consulting Services</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Expert guidance to help you make informed technology decisions and optimize your digital infrastructure.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {consultingServices.map((service, index) => (
              <motion.div
                key={service.title}
                className="floating-card p-8"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5, scale: 1.02 }}
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{service.description}</p>
                
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Deliverables:</h4>
                  <div className="space-y-2">
                    {service.deliverables.map((deliverable, deliverableIndex) => (
                      <div key={deliverableIndex} className="flex items-center space-x-3">
                        <div className="flex-shrink-0 w-4 h-4 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center">
                          <Check className="h-2 w-2 text-white" />
                        </div>
                        <span className="text-gray-700">{deliverable}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <Link
                  to="/contact"
                  className="inline-flex items-center text-primary-600 font-semibold hover:text-primary-700 transition-colors duration-300"
                >
                  Learn More
                  <Rocket className="ml-2 h-4 w-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-gradient-to-r from-secondary-700 to-primary-700">
        <div className="container-custom">
          <motion.div
            className="text-center text-white"
            initial={{ opacity: 0, y: 30 }}
            while