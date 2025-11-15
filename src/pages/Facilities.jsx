import { motion } from 'framer-motion'
import HeroSection from '../components/HeroSection'
import FacilityCard from '../components/FacilityCard'
import BookingCTA from '../components/BookingCTA'

const facilities = [
  {
    title: 'Swimming Pool',
    icon: '🏊',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=80',
    description: 'Our stunning infinity pool offers crystal-clear waters with breathtaking views. Perfect for a refreshing swim or simply relaxing by the poolside with a tropical cocktail.',
    features: [
      'Infinity edge design',
      'Poolside bar service',
      'Sun loungers and umbrellas',
      'Pool towels provided',
      'Open 24/7',
    ],
  },
  {
    title: 'Spa & Wellness',
    icon: '🧘',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=1200&q=80',
    description: 'Rejuvenate your mind and body with our range of traditional Thai massages and modern wellness treatments. Our skilled therapists provide a tranquil escape from everyday stress.',
    features: [
      'Traditional Thai massage',
      'Aromatherapy treatments',
      'Hot stone therapy',
      'Facial treatments',
      'Couples packages available',
    ],
  },
  {
    title: 'Fitness Center',
    icon: '💪',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&q=80',
    description: 'Stay active during your stay with our fully equipped fitness center. Featuring modern cardio and strength training equipment in a comfortable, air-conditioned space.',
    features: [
      'Cardio equipment',
      'Free weights',
      'Yoga mats available',
      'Air-conditioned',
      'Open 24/7',
    ],
  },
  {
    title: 'Bliss Bites Restaurant',
    icon: '🍽️',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80',
    description: 'Experience authentic Thai cuisine and international favorites at Bliss Bites. Our restaurant serves breakfast, lunch, and dinner in a beautiful setting overlooking the pool.',
    features: [
      'Open 11 AM - 10 PM',
      'Thai & seafood specialties',
      'Continental options',
      'Poolside dining available',
      'Private dining options',
    ],
  },
  {
    title: 'Travel Desk & Island Tours',
    icon: '🏝️',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&q=80',
    description: 'Explore the beauty of Krabi with our curated tours. From the famous 4-island tour to jungle adventures, our travel desk helps you discover the best of Southern Thailand.',
    features: [
      '4-island tour packages',
      'Long-tail boat trips',
      'Jungle trekking',
      'Rock climbing tours',
      'Snorkeling & diving',
    ],
  },
  {
    title: 'Rooftop Lounge',
    icon: '🌅',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&q=80',
    description: 'Unwind at our exclusive rooftop lounge with panoramic views of Ao Nang and the Andaman Sea. Perfect for sunset cocktails and evening relaxation.',
    features: [
      'Panoramic sea views',
      'Sunset cocktails',
      'Comfortable seating',
      'Light snacks available',
      'Open until late',
    ],
  },
  {
    title: 'Beach Shuttle Service',
    icon: '🚐',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&q=80',
    description: 'Complimentary hourly shuttle service to Ao Nang Beach. Just 7 minutes away, making it easy to enjoy the pristine sands and crystal-clear waters.',
    features: [
      'Hourly departures',
      'Complimentary service',
      '7-minute journey',
      'Flexible return times',
      'Beach towels provided',
    ],
  },
  {
    title: 'Additional Services',
    icon: '✨',
    image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&q=80',
    description: 'We offer a range of additional services to make your stay as comfortable and convenient as possible.',
    features: [
      'Free WiFi throughout',
      '24/7 front desk',
      'Airport transfers',
      'Laundry service',
      'Scooter rentals',
    ],
  },
]

export default function Facilities() {
  return (
    <div className="pt-24 bg-white">
      <HeroSection
        title="Our Facilities"
        subtitle="Everything you need for the perfect stay"
        backgroundImage="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1920&q=80"
        ctaText="Book Now"
        ctaLink="/rooms"
      />

      {/* Facilities Grid */}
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
              World-Class Amenities
            </h2>
            <p className="text-xl sm:text-2xl text-gray-600 font-light">
              Discover all that Krabi Bliss has to offer
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilities.map((facility, index) => (
              <FacilityCard key={facility.title} facility={facility} index={index} />
            ))}
          </div>
        </div>
      </section>

      <BookingCTA />
    </div>
  )
}
