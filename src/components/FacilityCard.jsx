import { motion } from 'framer-motion'

export default function FacilityCard({ facility, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
      className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-premium-lg transition-all duration-500 border border-gray-100"
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={facility.image}
          alt={facility.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Icon Badge */}
        <div className="absolute top-6 left-6">
          <div className="text-5xl bg-white/95 backdrop-blur-sm rounded-2xl w-16 h-16 flex items-center justify-center shadow-lg">
            {facility.icon}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8">
        <h3 className="text-2xl font-display font-bold mb-4 text-dark-gray group-hover:text-turquoise transition-colors">
          {facility.title}
        </h3>
        
        {facility.description && (
          <p className="text-gray-600 mb-6 leading-relaxed">
            {facility.description}
          </p>
        )}

        {/* Features */}
        {facility.features && (
          <ul className="space-y-3">
            {facility.features.map((feature, idx) => (
              <li key={idx} className="flex items-start text-gray-600">
                <span className="text-turquoise mr-3 mt-1">✓</span>
                <span className="text-sm">{feature}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.div>
  )
}

