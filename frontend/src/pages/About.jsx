import React from 'react'
import { motion } from 'framer-motion'
import { FaGraduationCap, FaCode, FaRocket } from 'react-icons/fa'

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
      },
    },
  }

  const highlights = [
    {
      icon: FaGraduationCap,
      title: 'Education',
      description: 'Software Engineering student at FAST NUCES (2022–2026)',
      color: 'text-neon-blue',
    },
    {
      icon: FaCode,
      title: 'Expertise',
      description: 'AI, full-stack development, and scalable software systems',
      color: 'text-neon-violet',
    },
    {
      icon: FaRocket,
      title: 'Experience',
      description: 'Team management, system architecture, and full-stack implementation',
      color: 'text-neon-purple',
    },
  ]

  return (
    <section id="about" className="min-h-screen py-20 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">About Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-blue to-neon-violet mx-auto mb-6"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Transforming ideas into practical, functional, and efficient solutions
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          {/* Main About Content */}
          <motion.div
            variants={itemVariants}
            className="glass-strong rounded-2xl p-8 md:p-12 mb-12"
          >
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              I am a Software Engineering student at <span className="text-neon-blue font-semibold">FAST NUCES</span> (2022–2026) with a strong interest in AI, full-stack development, and scalable software systems. I enjoy transforming ideas into practical, functional, and efficient solutions.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              My experience includes managing teams, leading development cycles, designing system architectures, and implementing full-stack applications using <span className="text-neon-violet font-semibold">MERN</span>, <span className="text-neon-violet font-semibold">Django</span>, <span className="text-neon-violet font-semibold">.NET</span>, <span className="text-neon-violet font-semibold">FastAPI</span>, and modern DevOps pipelines.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              I aim to work on impactful software solutions, contribute to innovation, and collaborate with technical teams to build the next generation of intelligent applications.
            </p>
          </motion.div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {highlights.map((highlight, index) => (
              <motion.div
                key={highlight.title}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -10 }}
                className="glass rounded-xl p-6 text-center group hover:glass-strong transition-all duration-300"
              >
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className={`${highlight.color} text-4xl mb-4 inline-block`}
                >
                  <highlight.icon />
                </motion.div>
                <h3 className="text-xl font-bold text-gray-200 mb-3">{highlight.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{highlight.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About

