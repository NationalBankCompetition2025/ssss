import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TestimonialCard from '@/components/TestimonialCard';
import { Button } from '@/components/ui/button';

const AboutPage = () => {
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
  }];


  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}>

            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              About Williamndut
            </h1>
            <div className="section-divider mx-auto w-32 mb-8"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Your partner in building high-performance organizations and achieving smooth scaling through proven strategies and frameworks.
            </p>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex justify-center lg:justify-start">

              <img
                src="https://newoaks.s3.us-west-1.amazonaws.com/NewOaks/5500/5fcafaee-a337-4d1b-ada9-3cb9b7896c95.png"
                alt="Rob Bier"
                className="rounded-lg shadow-lg max-w-full h-auto" />

            </motion.div>

            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}>

              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Meet Rob
              </h2>
              <div className="section-divider mb-8"></div>
              <div className="prose prose-lg text-gray-700 mb-8">
                <p className="font-semibold mb-4 text-lg">
                  Rob Bier is a seasoned expert in building high-performance organizations, with more than 25 years' experience in the field.
                </p>
                <p className="mb-4">
                  He has worked with over 40 scale-ups, including six that became unicorns and one that reached decacorn status during the time he supported them. Some of his clients include Crypto.com, Traveloka, Trax Retail, NinjaVan, Ajaib, Kredivo, and PropertyGuru. His outstanding track record as an advisor is based on strong foundations: he built two successful companies of his own: Sparck, a fintech acquired by Citigroup, and antfactory, a pioneering venture capital firm and venture builder in Europe.
                </p>
                <p className="mb-4">
                  Prior to that he spent 12 years as a senior partner in the Organizational Performance practice of Monitor Group (now Monitor Deloitte), the leading strategy firm. He has also served on the Management Advisory Board of TowerBrook Capital Partners, a private equity firm with $21 Bn under management.
                </p>
                <p>
                  Rob advises CEOs, runs powerful top team workshops, and leads organizational transformation projects. Regardless of how he engages, Rob's mission remains constant: equipping leaders with the insights, skills, and tools to become master organization builders, unlocking the highest performance levels within their organizations, and achieving smooth scaling.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild className="bg-[#01ab6b] hover:bg-[#018a56] text-white rounded-full px-8">
                  <a href="https://robbier.substack.com/" target="_blank" rel="noopener noreferrer">
                    Read My Blog
                  </a>
                </Button>
                <Button asChild variant="outline" className="rounded-full px-8 border-gray-600 text-gray-600 hover:bg-gray-600 hover:text-white">
                  <a href="https://www.linkedin.com/in/robbier/" target="_blank" rel="noopener noreferrer">
                    Follow me on LinkedIn
                  </a>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="section-divider"></div>

      {/* Testimonials Section */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12">

            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Words from my clients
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

      <Footer />
    </div>);

};

export default AboutPage;