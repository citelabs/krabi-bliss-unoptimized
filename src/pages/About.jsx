import { motion } from 'framer-motion'
import HeroSection from '../components/HeroSection'
import BookingCTA from '../components/BookingCTA'

const values = [
  {
    icon: '❤️',
    title: 'Guest-First Service',
    description: 'Every decision we make is centered around providing exceptional experiences for our guests.',
  },
  {
    icon: '🌱',
    title: 'Sustainability',
    description: 'We are committed to environmental responsibility and sustainable tourism practices.',
  },
  {
    icon: '🤝',
    title: 'Authentic Hospitality',
    description: 'Experience genuine Thai hospitality with a modern, luxurious touch.',
  },
  {
    icon: '✨',
    title: 'Excellence',
    description: 'We strive for excellence in every detail, from service to amenities.',
  },
]

export default function About() {
  return (
    <div className="pt-24 bg-white">
      <HeroSection
        title="About Krabi Bliss"
        subtitle="Our story, mission, and commitment to you"
        backgroundImage="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1920&q=80"
        ctaText="Book Now"
        ctaLink="/rooms"
      />

      {/* Story Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative h-[500px] rounded-3xl overflow-hidden shadow-premium-lg"
            >
              <img
                src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&q=80"
                alt="Krabi Bliss"
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-5xl sm:text-6xl md:text-7xl font-display font-bold mb-8 text-dark-gray leading-tight">
                Our Story
              </h2>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed font-light">
                Krabi Bliss was born from a vision to create a sanctuary where modern luxury 
                meets authentic Thai hospitality. Located just 7 minutes from the pristine Ao Nang 
                Beach, our boutique resort offers an intimate escape in one of Thailand's most 
                beautiful destinations.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Founded with a passion for creating unforgettable experiences, we've carefully 
                designed every aspect of Krabi Bliss to reflect the natural beauty and cultural 
                richness of Southern Thailand.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We believe that true luxury lies not just in beautiful surroundings, but in 
                the genuine care and attention we provide to each and every guest.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-32 bg-gradient-to-b from-white via-gray-50/50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-display font-bold mb-8 text-dark-gray">
              Our Mission
            </h2>
            <p className="text-xl sm:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed font-light">
              To provide an unparalleled luxury experience that celebrates the natural beauty 
              of Krabi while honoring authentic Thai hospitality. We are committed to creating 
              a sanctuary where guests can relax, rejuvenate, and create lasting memories.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="bg-white p-10 rounded-3xl shadow-premium-lg hover:shadow-2xl transition-all border border-gray-100 text-center"
              >
                <div className="text-6xl mb-6">{value.icon}</div>
                <h3 className="text-2xl font-display font-semibold mb-4 text-dark-gray">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Guest-First Service */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-5xl sm:text-6xl md:text-7xl font-display font-bold mb-8 text-dark-gray leading-tight">
                Guest-First Service Approach
              </h2>
              <p className="text-xl text-gray-600 mb-6 leading-relaxed font-light">
                At Krabi Bliss, our guests are at the heart of everything we do. We believe 
                that exceptional service goes beyond meeting expectations—it's about anticipating 
                needs and creating moments of delight.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our team is trained to provide personalized attention, ensuring that every 
                interaction is warm, professional, and memorable.
              </p>
              <ul className="space-y-4 text-gray-600">
                {['24/7 front desk support', 'Personalized concierge services', 'Rapid response to all requests', 'Attention to every detail'].map((item, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="text-turquoise mr-4 mt-1 text-xl">✓</span>
                    <span className="text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative h-[500px] rounded-3xl overflow-hidden shadow-premium-lg"
            >
              <img
                src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&q=80"
                alt="Service"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sustainability */}
      <section className="py-32 bg-gradient-to-b from-white to-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-display font-bold mb-8 text-dark-gray">
              Our Commitment to Sustainability
            </h2>
            <p className="text-xl sm:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed font-light">
              We believe in responsible tourism that preserves the natural beauty of Krabi 
              for future generations.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Environmental Protection',
                description: 'We implement eco-friendly practices including waste reduction, water conservation, and energy efficiency measures.',
              },
              {
                title: 'Local Community',
                description: 'We support local businesses, employ local staff, and contribute to community development initiatives.',
              },
              {
                title: 'Cultural Preservation',
                description: 'We celebrate and preserve Thai culture through authentic experiences and respectful tourism practices.',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="bg-white p-10 rounded-3xl shadow-premium-lg border border-gray-100"
              >
                <h3 className="text-2xl font-display font-semibold mb-6 text-dark-gray">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-lg">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-display font-bold mb-8 text-dark-gray">
              Our Team
            </h2>
            <p className="text-xl sm:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed font-light">
              Our dedicated team of hospitality professionals is committed to making your 
              stay at Krabi Bliss unforgettable.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative h-[500px] rounded-3xl overflow-hidden shadow-premium-lg max-w-5xl mx-auto"
          >
            <img
              src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&q=80"
              alt="Our Team"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      <BookingCTA />
    </div>
  )
}
