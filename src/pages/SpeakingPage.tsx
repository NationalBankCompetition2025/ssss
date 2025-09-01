import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const SpeakingPage = () => {
  const topics = [
  {
    title: "Building High-Performance Organizations",
    description: "Learn the essential frameworks and strategies for creating organizations that scale smoothly while maintaining high performance levels."
  },
  {
    title: "The Art of Smooth Scaling",
    description: "Discover the 20 essential rituals that eliminate friction and enable sustainable growth in fast-growing companies."
  },
  {
    title: "Leadership in Scale-Up Companies",
    description: "Master the leadership skills and mindset shifts required to successfully guide organizations through rapid growth phases."
  },
  {
    title: "Organizational Friction: Friend or Foe?",
    description: "Understand how to identify, eliminate harmful friction while preserving the good friction that drives innovation and quality."
  }];


  const experience = [
  "25+ years in organizational performance",
  "Worked with 40+ scale-ups including 6 unicorns",
  "Former Monitor Group senior partner",
  "Built and scaled multiple successful companies",
  "Author of 'Smooth Scaling'"];


  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="bg-gray-100 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}>

              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                Speaking Engagements
              </h1>
              <div className="prose prose-lg text-gray-700 mb-8">
                <p className="mb-4">
                  Rob Bier is a sought-after keynote speaker who brings decades of experience in building high-performance organizations to audiences around the world.
                </p>
                <p className="mb-4">
                  Drawing from his extensive work with unicorns, scale-ups, and Fortune 500 companies, Rob delivers actionable insights that help leaders navigate the challenges of organizational scaling.
                </p>
                <p>
                  His engaging presentations combine real-world case studies, practical frameworks, and interactive elements that leave audiences with immediately applicable tools for their organizations.
                </p>
              </div>
              <Button asChild className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-8">
                <Link to="/contact">Book a Speaking Engagement</Link>
              </Button>
            </motion.div>

            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex justify-center">

              <img
                src="https://newoaks.s3.us-west-1.amazonaws.com/NewOaks/5500/5fcafaee-a337-4d1b-ada9-3cb9b7896c95.png"
                alt="Rob Bier Speaking"
                className="rounded-lg shadow-lg max-w-full h-auto" />

            </motion.div>
          </div>
        </div>
      </section>

      {/* Speaking Topics */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12">

            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Popular Speaking Topics
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Rob's presentations can be customized for your audience and event objectives
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {topics.map((topic, index) =>
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}>

                <Card className="h-full hover:shadow-xl transition-shadow duration-300">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {topic.title}
                    </h3>
                    <p className="text-gray-700">
                      {topic.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="bg-slate-800 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}>

              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
                Why Choose Rob as Your Speaker
              </h2>
              <ul className="space-y-4">
                {experience.map((item, index) =>
                <li key={index} className="flex items-start text-white">
                    <span className="text-orange-500 mr-3 mt-1">•</span>
                    <span>{item}</span>
                  </li>
                )}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white p-8 rounded-lg shadow-lg">

              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                What You Get
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 mt-1">✓</span>
                  <span>Customized content for your audience</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 mt-1">✓</span>
                  <span>Interactive presentation style</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 mt-1">✓</span>
                  <span>Practical takeaways and frameworks</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 mt-1">✓</span>
                  <span>Q&A session with audience</span>
                </li>
                <li className="flex items-start">
                  <span className="text-orange-500 mr-3 mt-1">✓</span>
                  <span>Pre-event consultation</span>
                </li>
              </ul>
              <Button asChild className="bg-orange-500 hover:bg-orange-600 text-white rounded-full w-full mt-6">
                <Link to="/contact">Inquire About Speaking</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>);

};

export default SpeakingPage;