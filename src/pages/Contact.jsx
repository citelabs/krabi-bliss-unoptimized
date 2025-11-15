import { motion } from 'framer-motion'
import { useState } from 'react'
import HeroSection from '../components/HeroSection'
import BookingCTA from '../components/BookingCTA'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you for your message! We will get back to you soon.')
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
    })
  }

  const contactInfo = [
    {
      icon: '📍',
      title: 'Address',
      content: 'Ao Nang Beach, Krabi, Thailand',
      detail: '7-minute walk from the beach',
    },
    {
      icon: '📞',
      title: 'Phone',
      content: '+66 XX XXX XXXX',
      detail: '24/7 available',
    },
    {
      icon: '✉️',
      title: 'Email',
      content: 'info@krabibliss.com',
      detail: 'We respond within 24 hours',
    },
  ]

  return (
    <div className="pt-24 bg-white">
      <HeroSection
        title="Contact Us"
        subtitle="We'd love to hear from you"
        backgroundImage="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1920&q=80"
        ctaText="Book Now"
        ctaLink="/rooms"
      />

      {/* Contact Info & Form */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-5xl sm:text-6xl font-display font-bold mb-8 text-dark-gray">
                Get in Touch
              </h2>
              <p className="text-xl text-gray-600 mb-12 leading-relaxed font-light">
                Have questions about your stay? Want to make a reservation? 
                Our team is here to help. Reach out to us through any of the 
                following channels.
              </p>

              <div className="space-y-8 mb-12">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    className="flex items-start space-x-6"
                  >
                    <div className="text-5xl">{info.icon}</div>
                    <div>
                      <h3 className="text-2xl font-display font-semibold mb-2 text-dark-gray">
                        {info.title}
                      </h3>
                      <p className="text-lg text-gray-700 mb-1">{info.content}</p>
                      <p className="text-sm text-gray-500">{info.detail}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="bg-gradient-to-br from-turquoise/10 to-turquoise/5 p-8 rounded-3xl border border-turquoise/20">
                <h3 className="font-display font-semibold text-xl text-dark-gray mb-4">Operating Hours</h3>
                <ul className="space-y-2 text-gray-700">
                  <li className="text-lg">Front Desk: 24/7</li>
                  <li className="text-lg">Restaurant: 11 AM - 10 PM</li>
                  <li className="text-lg">Spa: 9 AM - 9 PM</li>
                </ul>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="bg-gradient-to-br from-gray-50 to-white p-10 rounded-3xl shadow-premium-lg border border-gray-100"
            >
              <h2 className="text-4xl sm:text-5xl font-display font-bold mb-8 text-dark-gray">
                Send us a Message
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-dark-gray mb-3">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-4 rounded-xl border-2 border-gray-200 focus:border-turquoise focus:ring-2 focus:ring-turquoise/20 transition-all bg-white text-dark-gray"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-dark-gray mb-3">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-4 rounded-xl border-2 border-gray-200 focus:border-turquoise focus:ring-2 focus:ring-turquoise/20 transition-all bg-white text-dark-gray"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-dark-gray mb-3">
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-5 py-4 rounded-xl border-2 border-gray-200 focus:border-turquoise focus:ring-2 focus:ring-turquoise/20 transition-all bg-white text-dark-gray"
                    placeholder="+66 XX XXX XXXX"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-dark-gray mb-3">
                    Subject *
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-4 rounded-xl border-2 border-gray-200 focus:border-turquoise focus:ring-2 focus:ring-turquoise/20 transition-all bg-white text-dark-gray"
                  >
                    <option value="">Select a subject</option>
                    <option value="booking">Booking Inquiry</option>
                    <option value="rooms">Room Information</option>
                    <option value="facilities">Facilities & Services</option>
                    <option value="dining">Dining & Restaurant</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-dark-gray mb-3">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-5 py-4 rounded-xl border-2 border-gray-200 focus:border-turquoise focus:ring-2 focus:ring-turquoise/20 transition-all resize-none bg-white text-dark-gray"
                    placeholder="Your message..."
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02, boxShadow: '0 20px 40px -10px rgba(43, 201, 200, 0.4)' }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full px-10 py-5 bg-gradient-to-r from-turquoise to-turquoise/90 text-white rounded-full font-semibold text-lg shadow-premium-lg hover:shadow-gold transition-all duration-300"
                >
                  Send Message
                </motion.button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-32 bg-gradient-to-b from-white to-gray-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl sm:text-6xl md:text-7xl font-display font-bold mb-6 text-dark-gray">
              Find Us
            </h2>
            <p className="text-xl sm:text-2xl text-gray-600 font-light">
              Located just 7 minutes walk from Ao Nang Beach
            </p>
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

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="mt-16 text-center"
          >
            <div className="inline-block bg-white p-8 rounded-3xl shadow-premium-lg border border-gray-100">
              <p className="text-xl text-gray-700 mb-2">
                <strong className="text-dark-gray">Address:</strong> Ao Nang Beach, Krabi, Thailand
              </p>
              <p className="text-gray-600">
                Just 7 minutes walk from the beach • Easy access to local attractions
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <BookingCTA />
    </div>
  )
}
