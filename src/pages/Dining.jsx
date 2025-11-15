import { motion } from 'framer-motion'
import HeroSection from '../components/HeroSection'
import BookingCTA from '../components/BookingCTA'

const breakfastItems = [
  {
    category: 'Thai Dishes',
    items: ['Pad Thai', 'Tom Yum Soup', 'Green Curry', 'Thai Fried Rice', 'Mango Sticky Rice'],
  },
  {
    category: 'Continental',
    items: ['Fresh Croissants', 'Assorted Pastries', 'Cereal Selection', 'Yogurt & Granola', 'Toast & Jam'],
  },
  {
    category: 'Fruits & Juices',
    items: ['Fresh Tropical Fruits', 'Orange Juice', 'Watermelon Juice', 'Pineapple Juice', 'Coconut Water'],
  },
  {
    category: 'Beverages',
    items: ['Premium Espresso', 'Cappuccino & Latte', 'Fresh Tea Selection', 'Hot Chocolate', 'Fresh Milk'],
  },
]

const restaurantMenu = [
  {
    category: 'Thai Specialties',
    items: [
      { name: 'Tom Yum Goong', price: '280', description: 'Spicy prawn soup with lemongrass' },
      { name: 'Pad Thai', price: '220', description: 'Stir-fried rice noodles with shrimp' },
      { name: 'Green Curry Chicken', price: '250', description: 'Creamy coconut curry with chicken' },
      { name: 'Massaman Beef', price: '320', description: 'Rich curry with tender beef' },
    ],
  },
  {
    category: 'Seafood',
    items: [
      { name: 'Grilled Prawns', price: '450', description: 'Fresh prawns with garlic butter' },
      { name: 'Steamed Fish', price: '380', description: 'Local fish with lime and chili' },
      { name: 'Seafood Platter', price: '680', description: 'Assorted fresh seafood' },
      { name: 'Crab Curry', price: '520', description: 'Spicy crab curry with coconut milk' },
    ],
  },
  {
    category: 'International',
    items: [
      { name: 'Beef Tenderloin', price: '580', description: 'Grilled with vegetables' },
      { name: 'Chicken Caesar Salad', price: '220', description: 'Fresh greens with grilled chicken' },
      { name: 'Margherita Pizza', price: '280', description: 'Classic Italian pizza' },
      { name: 'Fish & Chips', price: '320', description: 'Beer-battered fish with fries' },
    ],
  },
]

export default function Dining() {
  return (
    <div className="pt-24 bg-white">
      <HeroSection
        title="Dining at Krabi Bliss"
        subtitle="Authentic flavors and exceptional dining experiences"
        backgroundImage="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80"
        ctaText="Book Now"
        ctaLink="/rooms"
      />

      {/* Breakfast Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-display font-bold mb-6 text-dark-gray">
              Complimentary Breakfast
            </h2>
            <p className="text-xl sm:text-2xl text-gray-600 max-w-3xl mx-auto font-light">
              Start your day with our extensive breakfast buffet featuring authentic Thai dishes, 
              continental favorites, and fresh tropical fruits. Included with all room bookings.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative h-[500px] rounded-3xl overflow-hidden shadow-premium-lg"
            >
              <img
                src="https://images.unsplash.com/photo-1526318896980-cf78c088247c?w=1200&q=80"
                alt="Breakfast"
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              {breakfastItems.map((category, index) => (
                <motion.div
                  key={category.category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-2xl shadow-lg border border-gray-100"
                >
                  <h3 className="font-display font-semibold text-2xl mb-4 text-dark-gray">
                    {category.category}
                  </h3>
                  <ul className="grid grid-cols-2 gap-3">
                    {category.items.map((item) => (
                      <li key={item} className="flex items-center text-gray-600">
                        <span className="text-turquoise mr-3">•</span>
                        <span className="text-base">{item}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
              <div className="p-6 bg-turquoise/10 rounded-2xl border border-turquoise/20">
                <p className="text-base text-gray-700 mb-2">
                  <strong className="text-dark-gray">Omelette Station:</strong> Made-to-order omelettes with your choice of ingredients
                </p>
                <p className="text-base text-gray-700">
                  <strong className="text-dark-gray">Vegan Options:</strong> Available daily upon request
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Restaurant Section */}
      <section className="py-32 bg-gradient-to-b from-white to-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-display font-bold mb-6 text-dark-gray">
              Bliss Bites Restaurant
            </h2>
            <p className="text-xl sm:text-2xl text-gray-600 mb-2 font-light">
              Open 11 AM - 10 PM daily
            </p>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Experience authentic Thai cuisine and international favorites in our beautiful 
              restaurant overlooking the pool.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {restaurantMenu.map((category, categoryIndex) => (
              <motion.div
                key={category.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: categoryIndex * 0.1, duration: 0.6 }}
                className="bg-white p-10 rounded-3xl shadow-premium-lg border border-gray-100"
              >
                <h3 className="text-2xl font-display font-bold mb-8 text-dark-gray border-b-2 border-turquoise pb-3">
                  {category.category}
                </h3>
                <div className="space-y-6">
                  {category.items.map((item) => (
                    <div key={item.name} className="pb-6 border-b border-gray-100 last:border-0">
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-semibold text-dark-gray text-lg">{item.name}</h4>
                        <span className="text-turquoise font-bold text-lg">
                          {item.price} THB
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">{item.description}</p>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white p-10 rounded-3xl shadow-premium-lg border border-gray-100"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              <div>
                <h3 className="text-2xl font-display font-bold mb-4 text-dark-gray">
                  In-Room Dining
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed text-lg">
                  Enjoy our full menu in the comfort of your room. Available 24/7 for your convenience.
                </p>
                <p className="text-sm text-gray-500">
                  Simply call our front desk or use the in-room menu to place your order.
                </p>
              </div>
              <div>
                <h3 className="text-2xl font-display font-bold mb-4 text-dark-gray">
                  Poolside Dining
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed text-lg">
                  Order from our restaurant menu and enjoy your meal by the pool. 
                  Perfect for a relaxing lunch or sunset dinner.
                </p>
                <p className="text-sm text-gray-500">
                  Available during restaurant hours (11 AM - 10 PM).
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-display font-bold mb-6 text-dark-gray">
              Dining Gallery
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80',
              'https://images.unsplash.com/photo-1526318896980-cf78c088247c?w=1200&q=80',
              'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200&q=80',
            ].map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="relative h-80 rounded-3xl overflow-hidden shadow-premium-lg"
              >
                <img
                  src={image}
                  alt={`Dining ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <BookingCTA />
    </div>
  )
}
