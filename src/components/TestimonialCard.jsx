import { motion } from 'framer-motion'

export default function TestimonialCard({ testimonial, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ y: -5, transition: { duration: 0.3 } }}
      className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-premium-lg transition-all duration-500 border border-gray-100 h-full flex flex-col"
    >
      {/* Rating Stars */}
      <div className="flex mb-4">
        {[...Array(testimonial.rating)].map((_, i) => (
          <span key={i} className="text-gold text-xl">★</span>
        ))}
      </div>

      {/* Testimonial Text */}
      <p className="text-gray-600 mb-6 italic leading-relaxed flex-grow text-lg">
        "{testimonial.text}"
      </p>

      {/* Author Info */}
      <div className="pt-6 border-t border-gray-100">
        <p className="font-semibold text-dark-gray text-lg">{testimonial.name}</p>
        <p className="text-sm text-gray-500 mt-1">{testimonial.location}</p>
      </div>
    </motion.div>
  )
}

