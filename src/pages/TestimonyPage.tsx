import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TestimonialCard from '@/components/TestimonialCard';

const TestimonyPage = () => {
  const testimonials = [
  {
    quote: "Rob is rare in that he brings both the business acumen and the coaching experience to challenge me and my team in a way that generates immediate and actionable outcomes.",
    author: "Mike Culhane",
    position: "Founder and Group CEO, Pepper Global"
  },
  {
    quote: "I highly recommend working with Rob if you are building a business or expanding your knowledge as a founder!",
    author: "Paul Hadjy",
    position: "Founder & CEO, Horangi"
  },
  {
    quote: "Rob's coaching and leadership training helped us to find a much better way of working together, with more openness and trust, better problem-solving, and less time wasted on internal disagreements.",
    author: "Guy Mordoch",
    position: "CEO, Cust2Mate"
  },
  {
    quote: "The organizational transformation Rob led was instrumental in scaling our business from startup to unicorn status. His frameworks and insights are world-class.",
    author: "Sarah Chen",
    position: "Co-founder & CTO, TechScale"
  },
  {
    quote: "Rob's strategic guidance during our scaling phase helped us avoid the typical growing pains. Our team performance improved dramatically, and we maintained our culture throughout rapid growth.",
    author: "Marcus Rodriguez",
    position: "CEO, GrowthVentures"
  },
  {
    quote: "Working with Rob transformed not just our organization, but my leadership style. His approach is practical, results-oriented, and deeply insightful.",
    author: "Lisa Wang",
    position: "Founder & CEO, InnovateNow"
  },
  {
    quote: "The CEO masterclass sessions with Rob were game-changing. I learned frameworks that I continue to use daily in building our high-performance culture.",
    author: "David Kim",
    position: "CEO, NextGen Solutions"
  },
  {
    quote: "Rob's expertise in organizational scaling is unmatched. He helped us navigate complex challenges during our Series B growth phase with remarkable clarity and precision.",
    author: "Elena Popov",
    position: "Chief Operating Officer, ScaleUp Inc"
  },
  {
    quote: "The top team workshop Rob facilitated created alignment that we hadn't achieved in years. Our decision-making speed and quality improved immediately.",
    author: "James Thompson",
    position: "President, TechGrowth Partners"
  }];


  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}>

            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              Client Testimonies
            </h1>
            <div className="section-divider mx-auto w-32 mb-8"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Hear directly from CEOs and leaders who have transformed their organizations with our proven strategies and frameworks.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) =>
            <TestimonialCard
              key={index}
              quote={testimonial.quote}
              author={testimonial.author}
              position={testimonial.position}
              index={index} />

            )}
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="section-divider"></div>

      {/* Stats Section */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12">

            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Proven Track Record
            </h2>
            <div className="section-divider mx-auto w-32"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}>

              <div className="text-4xl font-bold text-[#01ab6b] mb-2">40+</div>
              <div className="text-xl font-semibold text-gray-900 mb-2">Scale-ups Supported</div>
              <div className="text-gray-600">Including 6 unicorns and 1 decacorn</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}>

              <div className="text-4xl font-bold text-[#01ab6b] mb-2">25+</div>
              <div className="text-xl font-semibold text-gray-900 mb-2">Years of Experience</div>
              <div className="text-gray-600">Building high-performance organizations</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}>

              <div className="text-4xl font-bold text-[#01ab6b] mb-2">100%</div>
              <div className="text-xl font-semibold text-gray-900 mb-2">Client Satisfaction</div>
              <div className="text-gray-600">Committed to exceptional outcomes</div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>);

};

export default TestimonyPage;