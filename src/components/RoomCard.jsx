import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function RoomCard({ room, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ y: -12, transition: { duration: 0.3 } }}
      className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-premium-lg transition-all duration-500"
    >
      {/* Image Container */}
      <div className="relative h-72 overflow-hidden">
        <img
          src={room.image}
          alt={room.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Size Badge */}
        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
          <span className="text-sm font-semibold text-dark-gray">{room.size}</span>
        </div>

        {/* View Badge */}
        {room.view && (
          <div className="absolute top-4 left-4 bg-turquoise/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
            <span className="text-sm font-semibold text-white">{room.view}</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-8">
        <h3 className="text-2xl font-display font-bold mb-3 text-dark-gray group-hover:text-turquoise transition-colors">
          {room.name}
        </h3>
        
        {room.description && (
          <p className="text-gray-600 mb-6 leading-relaxed line-clamp-2">
            {room.description}
          </p>
        )}

        {/* Price */}
        <div className="flex items-baseline justify-between mb-6 pb-6 border-b border-gray-100">
          <div>
            <span className="text-3xl font-bold text-turquoise">{room.price}</span>
            <span className="text-gray-500 ml-2">THB</span>
          </div>
          <span className="text-sm text-gray-500">/night</span>
        </div>

        {/* Features */}
        {room.features && (
          <div className="mb-6">
            <div className="grid grid-cols-2 gap-2">
              {room.features.slice(0, 4).map((feature) => (
                <div key={feature} className="flex items-center text-sm text-gray-600">
                  <span className="text-turquoise mr-2">✓</span>
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CTA Button */}
        <Link to="/rooms">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-3.5 bg-gradient-to-r from-turquoise to-turquoise/90 text-white rounded-xl font-semibold shadow-lg hover:shadow-gold transition-all duration-300"
          >
            View Details
          </motion.button>
        </Link>
      </div>
    </motion.div>
  )
}

