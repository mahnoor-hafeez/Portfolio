import React from 'react'
import { motion } from 'framer-motion'
import { FaCode, FaServer, FaCloud, FaTools } from 'react-icons/fa'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: FaCode,
      skills: ['C++', 'C#', 'Java', 'Python', 'JavaScript', 'HTML', 'CSS'],
      color: 'from-neon-blue to-blue-600',
    },
    {
      title: 'Frameworks & Technologies',
      icon: FaServer,
      skills: [
        'MERN Stack',
        'MongoDB',
        'Express.js',
        'React',
        'Node.js',
        'Django',
        'FastAPI',
        '.NET Framework',
        'UI/UX Design',
      ],
      color: 'from-neon-violet to-purple-600',
    },
    {
      title: 'CI/CD & DevOps',
      icon: FaCloud,
      skills: ['Docker', 'Kubernetes', 'GitHub Actions', 'Jenkins'],
      color: 'from-neon-purple to-purple-700',
    },
    {
      title: 'Tools & Others',
      icon: FaTools,
      skills: ['Git', 'VS Code', 'Postman', 'Figma', 'Agile/Scrum'],
      color: 'from-blue-500 to-neon-violet',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
      },
    },
  }

  return (
    <section id="skills" className="min-h-screen py-20 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Technical Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-neon-blue to-neon-violet mx-auto mb-6"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto"
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -5 }}
              className="glass-strong rounded-2xl p-6 md:p-8"
            >
              {/* Category Header */}
              <div className="flex items-center space-x-4 mb-6">
                <div className={`p-3 rounded-lg bg-gradient-to-br ${category.color} text-white`}>
                  <category.icon className="text-2xl" />
                </div>
                <h3 className="text-2xl font-bold text-gray-200">{category.title}</h3>
              </div>

              {/* Skills Grid */}
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                    whileHover={{ scale: 1.1, rotate: 2 }}
                    className="px-4 py-2 glass rounded-lg text-sm font-medium text-gray-300 hover:text-white hover:border-neon-blue border border-transparent transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Skills

