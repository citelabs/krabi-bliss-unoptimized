import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import HeroSection from '../components/HeroSection'
import BookingCTA from '../components/BookingCTA'

const galleryImages = [
  {
    category: 'Rooms',
    images: [
      { url: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80', title: 'Deluxe Garden View Room' },
      { url: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200&q=80', title: 'Superior Pool Access Room' },
      { url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=80', title: 'Family Suite' },
      { url: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&q=80', title: 'Ocean Breeze Penthouse' },
    ],
  },
  {
    category: 'Pool',
    images: [
      { url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=80', title: 'Infinity Pool' },
      { url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=80', title: 'Poolside Area' },
      { url: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=80', title: 'Pool Access Room' },
    ],
  },
  {
    category: 'Spa',
    images: [
      { url: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&q=80', title: 'Spa Treatment Room' },
      { url: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&q=80', title: 'Wellness Center' },
    ],
  },
  {
    category: 'Dining',
    images: [
      { url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80', title: 'Bliss Bites Restaurant' },
      { url: 'https://images.unsplash.com/photo-1526318896980-cf78c088247c?w=1200&q=80', title: 'Breakfast Buffet' },
      { url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&q=80', title: 'Poolside Dining' },
    ],
  },
  {
    category: 'Rooftop',
    images: [
      { url: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&q=80', title: 'Rooftop Lounge' },
      { url: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&q=80', title: 'Sunset Views' },
    ],
  },
  {
    category: 'Ao Nang Beach',
    images: [
      { url: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&q=80', title: 'Ao Nang Beach' },
      { url: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&q=80', title: 'Beach Views' },
      { url: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&q=80', title: 'Crystal Clear Waters' },
    ],
  },
]

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedImage, setSelectedImage] = useState(null)

  const allImages = galleryImages.flatMap((cat) =>
    cat.images.map((img) => ({ ...img, category: cat.category }))
  )

  const filteredImages =
    selectedCategory === 'All'
      ? allImages
      : allImages.filter((img) => img.category === selectedCategory)

  const categories = ['All', ...galleryImages.map((cat) => cat.category)]

  return (
    <div className="pt-24 bg-white">
      <HeroSection
        title="Gallery"
        subtitle="Explore the beauty of Krabi Bliss"
        backgroundImage="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1920&q=80"
        ctaText="Book Now"
        ctaLink="/rooms"
      />

      {/* Category Filter */}
      <section className="py-16 bg-white border-b border-gray-100 sticky top-24 z-40 backdrop-blur-sm bg-white/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-8 py-3 rounded-full font-semibold text-base transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-turquoise to-turquoise/90 text-white shadow-premium-lg'
                    : 'bg-gray-100 text-dark-gray hover:bg-gray-200'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Image Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            <AnimatePresence>
              {filteredImages.map((image, index) => (
                <motion.div
                  key={`${image.category}-${index}`}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4 }}
                  whileHover={{ y: -8, transition: { duration: 0.3 } }}
                  className="relative aspect-square rounded-2xl overflow-hidden shadow-lg hover:shadow-premium-lg cursor-pointer group"
                  onClick={() => setSelectedImage(image)}
                >
                  <img
                    src={image.url}
                    alt={image.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <div className="absolute bottom-6 left-6 right-6 text-white">
                      <p className="font-semibold text-lg mb-1">{image.title}</p>
                      <p className="text-sm opacity-90">{image.category}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="relative max-w-6xl max-h-[90vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.url}
                alt={selectedImage.title}
                className="max-w-full max-h-[90vh] object-contain rounded-2xl shadow-2xl"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-8 text-white rounded-b-2xl">
                <h3 className="text-3xl font-display font-bold mb-2">
                  {selectedImage.title}
                </h3>
                <p className="text-lg opacity-90">{selectedImage.category}</p>
              </div>
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-6 right-6 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <BookingCTA />
    </div>
  )
}
