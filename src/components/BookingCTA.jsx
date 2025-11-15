import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function BookingCTA({ 
  title = "Ready for Your Perfect Getaway?",
  subtitle = "Book your stay at Krabi Bliss and experience luxury like never before",
  buttonText = "Book Now",
  link = "/rooms"
}) {
  return (
    <section className="py-24 bg-gradient-to-r from-turquoise via-turquoise/95 to-turquoise/90 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold mb-6 text-white leading-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xl sm:text-2xl text-white/95 mb-10 font-light max-w-2xl mx-auto">
              {subtitle}
            </p>
          )}
          <Link to={link}>
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 25px 50px -12px rgba(255, 255, 255, 0.3)' }}
              whileTap={{ scale: 0.95 }}
              className="px-12 py-5 bg-white text-turquoise rounded-full font-bold text-lg shadow-premium-lg hover:shadow-2xl transition-all duration-300"
            >
              {buttonText}
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

