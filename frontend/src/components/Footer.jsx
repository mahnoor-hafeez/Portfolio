import React from 'react'
import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    { icon: FaGithub, href: 'https://github.com/mahnoor-hafeez', label: 'GitHub' },
    { icon: FaLinkedin, href: 'https://www.linkedin.com/in/mahnoor-hafeezz-738972250', label: 'LinkedIn' },
    { icon: FaEnvelope, href: 'mailto:hafezzmahnoor@gmail.com', label: 'Email' },
  ]

  return (
    <footer className="relative bg-dark-secondary border-t border-white/10 mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-xl font-bold gradient-text mb-4">Mahnoor Hafeez</h3>
            <p className="text-gray-400 text-sm">
              Software Engineer | AI & Full-Stack Developer
            </p>
            <p className="text-gray-400 text-sm mt-2">
              Final-Year FAST NUCES Student
            </p>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-xl font-bold text-gray-300 mb-4">Contact</h3>
            <div className="space-y-2 text-gray-400 text-sm">
              <a
                href="mailto:hafezzmahnoor@gmail.com"
                className="flex items-center space-x-2 hover:text-neon-blue transition-colors duration-300"
              >
                <FaEnvelope className="text-neon-blue" />
                <span>hafezzmahnoor@gmail.com</span>
              </a>
              <a
                href="tel:+923157020423"
                className="flex items-center space-x-2 hover:text-neon-blue transition-colors duration-300"
              >
                <FaPhone className="text-neon-blue" />
                <span>+92-315-7020423</span>
              </a>
              <div className="flex items-start space-x-2">
                <FaMapMarkerAlt className="text-neon-violet mt-1" />
                <span>Bahria Town, Phase 4, Rawalpindi</span>
              </div>
            </div>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-xl font-bold text-gray-300 mb-4">Follow Me</h3>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('mailto:') ? '_self' : '_blank'}
                  rel={social.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                  onClick={(e) => {
                    if (social.href.startsWith('mailto:')) {
                      window.location.href = social.href;
                    }
                  }}
                  whileHover={{ scale: 1.2, y: -5 }}
                  whileTap={{ scale: 0.9 }}
                  className="text-gray-400 hover:text-neon-blue transition-colors duration-300 cursor-pointer"
                  aria-label={social.label}
                  style={{ pointerEvents: 'auto' }}
                >
                  <social.icon className="text-2xl" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="border-t border-white/10 pt-8 text-center text-gray-400 text-sm"
        >
          <p>
            © {currentYear} Mahnoor Hafeez. All rights reserved. Built with React & Express.
          </p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer

