import React from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt, FaCode, FaRobot, FaDocker, FaLaptopCode } from 'react-icons/fa'

const Projects = () => {
  const projects = [
    {
      title: 'Edusign',
      subtitle: 'Final Year Project – Ongoing',
      description: 'A two-way sign language educational platform enabling real-time communication between teachers and deaf students.',
      features: [
        'Sign-to-Text Module: Converts student sign gestures to text using AI & computer vision',
        'Text/Speech-to-Sign Module: Converts teacher speech/text into sign animations',
        'Enhances inclusivity, accessibility, and classroom interaction',
      ],
      techStack: ['Python', 'NLP', 'RAG', 'Machine Learning', 'React', 'FastAPI'],
      role: 'Researcher, AI Developer, Full-Stack Developer',
      icon: FaRobot,
      status: 'ongoing',
    },
    {
      title: 'Recipe Recommendation System',
      subtitle: 'AI + GA Project ',
      description: 'A smart recipe recommendation engine using AI, Machine Learning, and Genetic Algorithms to generate personalized recipe suggestions.',
      features: [
        'Led a development team using structured Agile workflow',
        'Implemented ML algorithms & GA for optimized recipe recommendations',
      ],
      techStack: ['ML', 'AI', 'Genetic Algorithms', 'Python', 'React'],
      role: 'Project Lead',
      icon: FaCode,
      status: 'completed',
    },
    {
      title: 'BizBoost AI',
      subtitle: 'AI-Powered Business Assistant',
      description: 'An AI-powered business assistant for small companies enabling intelligent automation and knowledge extraction.',
      features: [
        'OCR-based business knowledge extraction',
        'NLP-powered customer support automation',
        'Auto-generation of advertisement content',
      ],
      techStack: ['Python', 'NLP', 'OCR', 'RAG'],
      role: 'Senior Software Developer & Tester',
      icon: FaRobot,
      status: 'completed',
    },
    {
      title: 'Army Mess Management System',
      subtitle: 'Management System',
      description: 'Developed a complete management system for army mess operations with integrated end-to-end workflows.',
      features: [
        'Led a team of 3 developers',
        'Integrated end-to-end workflows using Django',
      ],
      techStack: ['Python', 'Django'],
      role: 'Scrum Master / Project Lead',
      icon: FaLaptopCode,
      status: 'completed',
    },
    {
      title: 'Hospital Management System',
      subtitle: 'MERN Stack Application',
      description: 'Developed a complete hospital management system in MERN. Consisting of an Admin panel, Doctor panel, and Patient panel.',
      features: [
        'Admin panel development and integration',
        'Multi-role access management',
      ],
      techStack: ['MERN Stack', 'MongoDB', 'Express.js', 'React', 'Node.js'],
      role: 'Admin Panel Developer',
      icon: FaCode,
      status: 'completed',
    },
    {
      title: 'Inventory Management System',
      subtitle: '.NET Framework Application',
      description: 'Worked with a development team using Agile methodologies to build a comprehensive inventory management system.',
      features: [
        'Principal developer & Scrum Master',
        'Agile methodology implementation',
      ],
      techStack: ['C#', '.NET Framework'],
      role: 'Principal Developer & Scrum Master',
      icon: FaCode,
      status: 'completed',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section id="projects" className="min-h-screen py-20 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Featured Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-blue to-neon-violet mx-auto mb-6"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A showcase of my work in AI, full-stack development, and software engineering
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={cardVariants}
              whileHover={{ scale: 1.03, y: -10 }}
              className="glass-strong rounded-2xl p-6 flex flex-col group hover:shadow-xl hover:shadow-neon-violet/20 transition-all duration-300"
            >
              {/* Project Header */}
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg bg-gradient-to-br ${index % 2 === 0 ? 'from-neon-blue to-blue-600' : 'from-neon-violet to-purple-600'} text-white`}>
                  <project.icon className="text-2xl" />
                </div>
                {project.status === 'ongoing' && (
                  <span className="px-3 py-1 text-xs font-semibold bg-yellow-500/20 text-yellow-400 rounded-full border border-yellow-500/50">
                    Ongoing
                  </span>
                )}
              </div>

              {/* Project Title & Subtitle */}
              <h3 className="text-2xl font-bold text-gray-200 mb-2 group-hover:text-neon-blue transition-colors duration-300">
                {project.title}
              </h3>
              <p className="text-sm text-neon-violet mb-4">{project.subtitle}</p>

              {/* Project Description */}
              <p className="text-gray-400 text-sm leading-relaxed mb-4 flex-grow">
                {project.description}
              </p>

              {/* Features List */}
              <ul className="text-gray-400 text-xs mb-4 space-y-1">
                {project.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-neon-blue mr-2">•</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mb-4">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-1 text-xs glass rounded text-gray-400 border border-white/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Role */}
              <div className="mt-auto pt-4 border-t border-white/10">
                <p className="text-xs text-gray-500">
                  <span className="text-neon-violet font-semibold">Role:</span> {project.role}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Projects

