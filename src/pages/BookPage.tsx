import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TestimonialCard from '@/components/TestimonialCard';

const BookPage = () => {
  const bookstores = [
  { name: 'Amazon', url: 'https://www.amazon.com/Smooth-Scaling-Rituals-Friction-Free-Organization/dp/1637560397/' },
  { name: 'Barnes & Noble', url: 'https://www.barnesandnoble.com/w/smooth-scaling-rob-bier/1143837624' },
  { name: 'Waterstones', url: 'https://www.waterstones.com/book/smooth-scaling/rob-bier/9781637560396' },
  { name: 'Bookshop.org', url: 'https://bookshop.org/p/books/smooth-scaling-sixteen-friction-busting-rituals-for-high-growth-organizations-rob-bier/20243000' }];


  const testimonials = [
  {
    quote: "Rob Bier has enormous experience helping high-growth companies—including ours—overcome the challenges of scaling. This book sums up his powerful method perfectly.",
    author: "Kris Marszalek",
    position: "Co-founder and CEO of Crypto.com"
  },
  {
    quote: "Smooth Scaling is a must-read for any business leader hoping to successfully navigate the critical transition points of their scaling journey.",
    author: "Hari V. Krishnan",
    position: "CEO And Managing Director Of PropertyGuru Group"
  },
  {
    quote: "Subtract friction and an organization will move faster, become more innovative and drive productivity gains.",
    author: "Donna Morris",
    position: "Executive Vice President, Chief People Officer, Walmart Inc"
  },
  {
    quote: "The idea of leaders as friction fixers is dynamite. Their job is to remove obstacles to help teams drive decisions and impact.",
    author: "Shantanu Narayan",
    position: "Chair and Chief Executive Officer of Adobe"
  },
  {
    quote: "Friction―good and bad―is among the most important but least understood elements of an organization.",
    author: "Reid Hoffman",
    position: "Co-Founder of LinkedIn and Partner at Greylock Partners"
  },
  {
    quote: "A leader's role in removing and managing friction is a powerful lens for building companies that go fast and slow at the right times.",
    author: "Clara Shih",
    position: "CEO of Salesforce AI"
  }];


  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#01ab6b] to-[#018a56] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}>

              <h1 className="text-4xl lg:text-5xl font-bold text-white mb-6">
                <span className="block">20 Essential Rituals</span>
                <span className="block">to Make Growing Your Business Frictionless and Sustainable.</span>
              </h1>
              <div className="mb-8">
                <blockquote className="text-lg text-white/95 mb-4 italic">
                  "Practical advice on how to hold powerful conversations that drive performance while creating a healthy and inclusive culture."
                </blockquote>
                <div className="text-white/90">
                  <p className="font-semibold">Amy C. Edmonson</p>
                  <p className="text-sm">Harvard Business School Professor Of Leadership And Author Of Right Kind Of Wrong</p>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild className="bg-white text-[#01ab6b] hover:bg-gray-100 rounded-full px-8 font-semibold">
                  <a href="https://www.amazon.com/Smooth-Scaling-Rituals-Friction-Free-Organization/dp/1637560397/" target="_blank" rel="noopener noreferrer">
                    Order My Book
                  </a>
                </Button>
                <Button asChild variant="outline" className="border-white text-white hover:bg-white hover:text-[#01ab6b] rounded-full px-8">
                  <a href="https://www.porchlightbooks.com/product/smooth-scaling-20-rituals-to-build-a-friction-free-organization--rob-bier/isbn/9781637560396" target="_blank" rel="noopener noreferrer">
                    Bulk Purchase
                  </a>
                </Button>
              </div>
            </motion.div>

            {/* Book Image */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex justify-center">

              <img
                src="https://newoaks.s3.us-west-1.amazonaws.com/NewOaks/5500/7a09d96f-12c5-41ed-a399-cc00c3ffd46e.png"
                alt="Smooth Scaling Book"
                className="max-w-full h-auto shadow-2xl" />

            </motion.div>
          </div>
        </div>
      </section>

      {/* Bookstores Section */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">AVAILABLE AT ALL GOOD BOOKSTORES</h2>
          <div className="flex flex-wrap justify-center items-center gap-8">
            {bookstores.map((store) =>
            <a
              key={store.name}
              href={store.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-[#01ab6b] transition-colors font-semibold">

                {store.name}
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="section-divider"></div>

      {/* Book Testimonials */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12">

            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Book Testimonials
            </h2>
            <div className="section-divider mx-auto w-32"></div>
          </motion.div>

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

      {/* About the Author */}
      <section className="bg-gray-50 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}>

              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                About the Author
              </h2>
              <div className="section-divider mb-8"></div>
              <div className="prose prose-lg text-gray-700">
                <p className="mb-4">
                  The world's understanding of how to build businesses has grown dramatically over the past 20 years. Yet one aspect remains a baffling challenge for most founders and CEOs: the question of how to build a high-performance organization that scales.
                </p>
                <p className="mb-4">
                  For the past 12 years Rob has sought to answer that question. As head of Trellis Partners he has tested and refined his ideas by partnering with the CEOs and leaders of some of the most successful growth companies, guiding them through the scaling process.
                </p>
                <p>
                  Prior to founding Trellis he was an entrepreneur, a venture capitalist, and a partner in the Organizational Performance practice of Monitor Group, so he has experienced the challenges that leaders of high-growth companies face from every angle. Smooth Scaling draws on this deep experience and synthesizes it into a unified approach to scaling that is both powerful and practical.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex justify-center">

              <img
                src="https://newoaks.s3.us-west-1.amazonaws.com/NewOaks/5500/5fcafaee-a337-4d1b-ada9-3cb9b7896c95.png"
                alt="Rob Bier"
                className="rounded-lg shadow-lg max-w-full h-auto" />

            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>);

};

export default BookPage;