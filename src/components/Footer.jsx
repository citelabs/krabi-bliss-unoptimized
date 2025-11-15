import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Footer() {
  const socialLinks = [
    { name: 'Facebook', icon: '📘' },
    { name: 'Instagram', icon: '📷' },
    { name: 'Twitter', icon: '🐦' },
  ]

  return (
    <footer className="bg-dark-gray text-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-turquoise rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl font-display font-bold mb-6 bg-gradient-to-r from-turquoise to-gold bg-clip-text text-transparent"
            >
              Krabi Bliss
            </motion.h3>
            <p className="text-gray-300 mb-6 max-w-md leading-relaxed text-lg">
              A luxurious tropical retreat near Ao Nang Beach, Krabi, Thailand. 
              Experience the perfect blend of modern comfort and authentic Thai hospitality.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href="#"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.15, y: -3 }}
                  className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-turquoise transition-all duration-300 border border-white/10 hover:border-turquoise"
                >
                  <span className="text-xl">{social.icon}</span>
                  <span className="sr-only">{social.name}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3">
              {['Rooms', 'Facilities', 'Dining', 'Gallery', 'About', 'Contact'].map((link, index) => (
                <motion.li
                  key={link}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    to={`/${link.toLowerCase()}`}
                    className="text-gray-300 hover:text-turquoise transition-colors duration-300 text-base"
                  >
                    {link}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-semibold text-lg mb-6 text-white">Contact</h4>
            <ul className="space-y-4 text-gray-300">
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-start"
              >
                <span className="text-turquoise mr-3 mt-1">📍</span>
                <span>Ao Nang Beach, Krabi, Thailand</span>
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="flex items-start"
              >
                <span className="text-turquoise mr-3 mt-1">📞</span>
                <span>+66 XX XXX XXXX</span>
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex items-start"
              >
                <span className="text-turquoise mr-3 mt-1">✉️</span>
                <span>info@krabibliss.com</span>
              </motion.li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-gray-400 text-sm">
              &copy; 2024 Krabi Bliss. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-turquoise transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-turquoise transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
