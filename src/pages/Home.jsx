import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay, EffectFade } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/effect-fade'
import HeroSection from '../components/HeroSection'
import RoomCard from '../components/RoomCard'
import FacilityCard from '../components/FacilityCard'
import TestimonialCard from '../components/TestimonialCard'
import BookingCTA from '../components/BookingCTA'

const rooms = [
  {
    id: 1,
    name: 'Deluxe Garden View Room',
    price: '1,990',
    size: '28 m²',
    view: 'Garden view',
    image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80',
    description: 'Elegant and comfortable room with stunning garden views. Perfect for couples seeking tranquility.',
    features: ['King/Twin bed', 'Private balcony', 'Rain shower', 'Smart TV'],
  },
  {
    id: 2,
    name: 'Superior Pool Access Room',
    price: '2,990',
    size: '32 m²',
    view: 'Pool access',
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200&q=80',
    description: 'Step directly from your room into our stunning infinity pool. The ultimate tropical experience.',
    features: ['Direct pool access', 'Private deck', 'King bed', 'Minibar'],
  },
  {
    id: 3,
    name: 'Family Suite',
    price: '4,200',
    size: '45 m²',
    view: 'Garden/Pool view',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=80',
    description: 'Spacious suite perfect for families. Features two comfortable bedrooms and a cozy living area.',
    features: ['2 bedrooms', 'Living area', 'Kitchenette', '2 bathrooms'],
  },
  {
    id: 4,
    name: 'Ocean Breeze Penthouse',
    price: '6,200',
    size: '60 m²',
    view: 'Sea + sunset view',
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&q=80',
    description: 'Our most luxurious accommodation. Enjoy breathtaking sea views and your own private rooftop jacuzzi.',
    features: ['Private jacuzzi', 'Spacious terrace', 'Sea views', 'Premium amenities'],
  },
]

const facilities = [
  {
    icon: '🏊',
    title: 'Swimming Pool',
    description: 'Crystal-clear infinity pool with stunning views',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=80',
    features: ['Infinity edge design', 'Poolside bar service', 'Sun loungers', 'Open 24/7'],
  },
  {
    icon: '🧘',
    title: 'Spa & Wellness',
    description: 'Rejuvenating treatments in a tranquil setting',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&q=80',
    features: ['Traditional Thai massage', 'Aromatherapy', 'Hot stone therapy', 'Facial treatments'],
  },
  {
    icon: '💪',
    title: 'Fitness Center',
    description: 'State-of-the-art equipment for your workout',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80',
    features: ['Cardio equipment', 'Free weights', 'Yoga mats', 'Open 24/7'],
  },
  {
    icon: '🍽️',
    title: 'Bliss Bites Restaurant',
    description: 'Authentic Thai and international cuisine',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80',
    features: ['Open 11 AM - 10 PM', 'Thai specialties', 'Seafood', 'Poolside dining'],
  },
  {
    icon: '🏝️',
    title: 'Island Tours',
    description: 'Explore the beautiful 4-island destinations',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&q=80',
    features: ['4-island tour', 'Long-tail boat trips', 'Snorkeling', 'Jungle trekking'],
  },
  {
    icon: '🌅',
    title: 'Rooftop Lounge',
    description: 'Sunset cocktails with panoramic views',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&q=80',
    features: ['Panoramic sea views', 'Sunset cocktails', 'Comfortable seating', 'Open until late'],
  },
]

const testimonials = [
  {
    name: 'Sarah Johnson',
    location: 'London, UK',
    text: 'Absolutely stunning property! The pool access room was a dream, and the breakfast was incredible. Will definitely return.',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    location: 'Singapore',
    text: 'Perfect location near Ao Nang Beach. The staff went above and beyond to make our stay memorable. Highly recommended!',
    rating: 5,
  },
  {
    name: 'Emma Williams',
    location: 'Sydney, Australia',
    text: 'The penthouse with the jacuzzi was worth every baht. Breathtaking sunset views and world-class service.',
    rating: 5,
  },
]

export default function Home() {
  return (
    <div className="overflow-hidden bg-white">
      {/* Hero Section */}
      <HeroSection
        title="Krabi Bliss"
        subtitle="A luxurious tropical retreat near Ao Nang Beach"
        backgroundImage="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1920&q=80"
        showScrollIndicator={true}
        ctaText="Book Your Stay"
        ctaLink="/rooms"
      />

      {/* Introduction Section */}
      <section className="py-32 bg-white relative">
        <div className="absolute inset-0 bg-gradient-to-b from-turquoise/5 via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-display font-bold mb-8 text-dark-gray leading-tight">
              Welcome to Paradise
            </h2>
            <p className="text-xl sm:text-2xl text-gray-600 leading-relaxed mb-8 font-light">
              Nestled just 7 minutes from the pristine Ao Nang Beach, Krabi Bliss offers 
              an unparalleled luxury experience in the heart of Krabi, Thailand.
            </p>
            <p className="text-lg sm:text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
              Our boutique resort combines modern elegance with authentic Thai hospitality, 
              creating unforgettable memories for every guest. From our stunning pool access 
              rooms to the breathtaking ocean-view penthouse, every detail has been carefully 
              crafted to ensure your comfort and relaxation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Rooms Preview */}
      <section className="py-32 bg-gradient-to-b from-white via-gray-50/50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-20"
          >
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-display font-bold mb-6 text-dark-gray">
              Our Rooms
            </h2>
            <p className="text-xl sm:text-2xl text-gray-600 font-light">
              Choose from our selection of luxurious accommodations
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {rooms.map((room, index) => (
              <RoomCard key={room.id} room={room} index={index} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Link to="/rooms">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 20px 40px -10px rgba(43, 201, 200, 0.4)' }}
                whileTap={{ scale: 0.95 }}
                className="px-12 py-5 bg-gradient-to-r from-turquoise to-turquoise/90 text-white rounded-full font-semibold text-lg shadow-premium-lg hover:shadow-gold transition-all duration-300"
              >
                View All Rooms
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Facilities Highlights */}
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
              World-Class Facilities
            </h2>
            <p className="text-xl sm:text-2xl text-gray-600 font-light">
              Everything you need for the perfect stay
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {facilities.map((facility, index) => (
              <FacilityCard key={facility.title} facility={facility} index={index} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Link to="/facilities">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-12 py-5 border-2 border-turquoise text-turquoise hover:bg-turquoise hover:text-white rounded-full font-semibold text-lg transition-all duration-300"
              >
                Explore All Facilities
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Breakfast Showcase */}
      <section className="py-32 bg-gradient-to-br from-turquoise/10 via-white to-turquoise/5 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-turquoise rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-5xl sm:text-6xl md:text-7xl font-display font-bold mb-8 text-dark-gray leading-tight">
                Start Your Day Right
              </h2>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed font-light">
                Our complimentary breakfast features an extensive selection of authentic 
                Thai dishes, continental favorites, fresh tropical fruits, and made-to-order 
                omelettes.
              </p>
              <p className="text-lg text-gray-600 mb-10 leading-relaxed">
                Enjoy your morning meal with premium espresso, fresh juices, and vegan options 
                available daily.
              </p>
              <Link to="/dining">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: '0 20px 40px -10px rgba(43, 201, 200, 0.4)' }}
                  whileTap={{ scale: 0.95 }}
                  className="px-12 py-5 bg-gradient-to-r from-turquoise to-turquoise/90 text-white rounded-full font-semibold text-lg shadow-premium-lg hover:shadow-gold transition-all duration-300"
                >
                  Explore Dining Options
                </motion.button>
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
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
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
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
              What Our Guests Say
            </h2>
            <p className="text-xl sm:text-2xl text-gray-600 font-light">
              Real experiences from our valued guests
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <TestimonialCard key={testimonial.name} testimonial={testimonial} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Image Carousel */}
      <section className="py-0 bg-dark-gray">
        <Swiper
          modules={[Navigation, Pagination, Autoplay, EffectFade]}
          spaceBetween={0}
          slidesPerView={1}
          navigation
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          effect="fade"
          className="h-[600px] md:h-[700px]"
        >
          <SwiperSlide>
            <div
              className="w-full h-full bg-cover bg-center"
              style={{
                backgroundImage: 'url(https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1920&q=80)',
              }}
            />
          </SwiperSlide>
          <SwiperSlide>
            <div
              className="w-full h-full bg-cover bg-center"
              style={{
                backgroundImage: 'url(https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920&q=80)',
              }}
            />
          </SwiperSlide>
          <SwiperSlide>
            <div
              className="w-full h-full bg-cover bg-center"
              style={{
                backgroundImage: 'url(https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1920&q=80)',
              }}
            />
          </SwiperSlide>
        </Swiper>
      </section>

      {/* Location Map */}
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
              Our Location
            </h2>
            <p className="text-xl sm:text-2xl text-gray-600 mb-2 font-light">
              Just 7 minutes walk from Ao Nang Beach
            </p>
            <p className="text-lg text-gray-500">Ao Nang Beach, Krabi, Thailand</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl overflow-hidden shadow-premium-lg"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31573.123456789!2d98.8180!3d8.0360!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOMKwMDInMDkuNiJOIDk4wrA0OSc0NC44IkU!5e0!3m2!1sen!2sus!4v1234567890123!5m2!1sen!2sus"
              width="100%"
              height="500"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Krabi Bliss Location"
              className="w-full"
            />
          </motion.div>
        </div>
      </section>

      {/* Final CTA */}
      <BookingCTA />
    </div>
  )
}
