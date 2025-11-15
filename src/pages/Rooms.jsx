import { motion } from 'framer-motion'
import { useState } from 'react'
import HeroSection from '../components/HeroSection'
import BookingCTA from '../components/BookingCTA'

const rooms = [
  {
    id: 1,
    name: 'Deluxe Garden View Room',
    price: '1,990',
    size: '28 m²',
    view: 'Garden view',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80',
    features: [
      'King/Twin bed',
      'Private balcony',
      'Rain shower',
      'Smart TV',
      'Air conditioning',
      'Free WiFi',
      'Minibar',
      'Safe deposit box',
    ],
    description: 'Elegant and comfortable room with stunning garden views. Perfect for couples seeking tranquility and natural beauty.',
  },
  {
    id: 2,
    name: 'Superior Pool Access Room',
    price: '2,990',
    size: '32 m²',
    view: 'Direct pool access',
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200&q=80',
    features: [
      'Direct pool access',
      'Private deck',
      'King bed',
      'Minibar',
      'Smart TV',
      'Rain shower',
      'Air conditioning',
      'Free WiFi',
    ],
    description: 'Step directly from your room into our stunning infinity pool. The ultimate tropical experience with seamless indoor-outdoor living.',
  },
  {
    id: 3,
    name: 'Family Suite',
    price: '4,200',
    size: '45 m²',
    view: 'Garden/Pool view',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=80',
    features: [
      '2 bedrooms',
      'Living area',
      'Kitchenette',
      'Dining space',
      '2 bathrooms',
      'Smart TVs',
      'Air conditioning',
      'Free WiFi',
    ],
    description: 'Spacious suite perfect for families. Features two comfortable bedrooms, a fully equipped kitchenette, and a cozy living area.',
  },
  {
    id: 4,
    name: 'Ocean Breeze Penthouse',
    price: '6,200',
    size: '60 m²',
    view: 'Sea + sunset view',
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&q=80',
    features: [
      'Private rooftop jacuzzi',
      'Spacious terrace',
      'Sea & sunset views',
      'Premium amenities',
      'King bed',
      'Smart TV',
      'Minibar',
      'Free WiFi',
    ],
    description: 'Our most luxurious accommodation. Enjoy breathtaking sea views, stunning sunsets, and your own private rooftop jacuzzi. The epitome of tropical luxury.',
  },
]

export default function Rooms() {
  const [selectedRoom, setSelectedRoom] = useState(null)

  return (
    <div className="pt-24 bg-white">
      {/* Hero Section */}
      <HeroSection
        title="Our Rooms"
        subtitle="Luxury accommodations for every traveler"
        backgroundImage="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1920&q=80"
        ctaText="Book Now"
        ctaLink="/rooms"
      />

      {/* Rooms Grid */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {rooms.map((room, index) => (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Image */}
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className={`relative h-[500px] rounded-3xl overflow-hidden shadow-premium-lg ${
                    index % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <img
                    src={room.image}
                    alt={room.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  
                  {/* Badges */}
                  <div className="absolute top-6 right-6 flex flex-col gap-3">
                    <div className="bg-white/95 backdrop-blur-sm px-5 py-2.5 rounded-full shadow-lg">
                      <span className="text-sm font-bold text-dark-gray">{room.size}</span>
                    </div>
                    <div className="bg-turquoise/95 backdrop-blur-sm px-5 py-2.5 rounded-full shadow-lg">
                      <span className="text-sm font-bold text-white">{room.view}</span>
                    </div>
                  </div>
                </motion.div>

                {/* Content */}
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className="mb-6">
                    <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold mb-6 text-dark-gray leading-tight">
                      {room.name}
                    </h2>
                    <p className="text-xl text-gray-600 mb-8 leading-relaxed font-light">
                      {room.description}
                    </p>
                  </div>

                  {/* Price */}
                  <div className="mb-8 pb-8 border-b border-gray-200">
                    <div className="flex items-baseline">
                      <span className="text-5xl sm:text-6xl font-bold text-turquoise">{room.price}</span>
                      <span className="text-gray-500 ml-3 text-lg">THB</span>
                    </div>
                    <span className="text-gray-500 text-sm">/night</span>
                  </div>

                  {/* Features */}
                  <div className="mb-10">
                    <h3 className="font-display font-semibold text-xl text-dark-gray mb-6">Features:</h3>
                    <div className="grid grid-cols-2 gap-4">
                      {room.features.map((feature) => (
                        <div key={feature} className="flex items-center text-gray-600">
                          <span className="text-turquoise mr-3 text-lg">✓</span>
                          <span className="text-base">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* CTA Button */}
                  <motion.button
                    whileHover={{ scale: 1.05, boxShadow: '0 20px 40px -10px rgba(43, 201, 200, 0.4)' }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedRoom(room)}
                    className="w-full md:w-auto px-12 py-5 bg-gradient-to-r from-turquoise to-turquoise/90 text-white rounded-full font-semibold text-lg shadow-premium-lg hover:shadow-gold transition-all duration-300"
                  >
                    Check Availability
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Modal */}
      {selectedRoom && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedRoom(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl p-10 max-w-lg w-full shadow-premium-lg"
          >
            <h3 className="text-3xl font-display font-bold mb-4 text-dark-gray">
              {selectedRoom.name}
            </h3>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Booking functionality would be integrated here. For now, please contact us directly 
              to check availability and make a reservation.
            </p>
            <div className="flex space-x-4">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedRoom(null)}
                className="flex-1 py-4 bg-gray-100 text-dark-gray rounded-xl font-semibold hover:bg-gray-200 transition-colors"
              >
                Close
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => window.location.href = '/contact'}
                className="flex-1 py-4 bg-gradient-to-r from-turquoise to-turquoise/90 text-white rounded-xl font-semibold shadow-lg hover:shadow-gold transition-all"
              >
                Contact Us
              </motion.button>
            </div>
          </motion.div>
        </div>
      )}

      {/* CTA Section */}
      <BookingCTA />
    </div>
  )
}
