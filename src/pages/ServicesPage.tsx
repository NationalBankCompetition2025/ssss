import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const ServicesPage = () => {
  const services = [
  {
    title: "Top Team Workshop",
    description: "Powerful workshops designed to align your leadership team and drive organizational performance. Rob works with C-level executives to eliminate friction and build high-performing teams.",
    features: [
    "Leadership alignment sessions",
    "Strategic planning workshops",
    "Team performance optimization",
    "Communication framework development"]

  },
  {
    title: "CEO Masterclass",
    description: "Intensive masterclasses for CEOs focused on scaling organizations effectively. Learn the essential skills and frameworks needed to build friction-free, high-growth companies.",
    features: [
    "Scaling strategy development",
    "Organizational design principles",
    "Performance measurement systems",
    "Leadership skill enhancement"]

  },
  {
    title: "Keynote Speaking",
    description: "Inspiring keynote presentations on organizational scaling, leadership, and building high-performance teams. Perfect for conferences, corporate events, and industry gatherings.",
    features: [
    "Customized presentations",
    "Interactive audience engagement",
    "Practical takeaways",
    "Q&A sessions"]

  },
  {
    title: "Advisory Services",
    description: "One-on-one advisory services for CEOs and senior leaders. Get personalized guidance on organizational challenges, scaling strategies, and leadership development.",
    features: [
    "Strategic advisory sessions",
    "Organizational assessment",
    "Custom solution development",
    "Ongoing support and guidance"]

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
              Services
            </h1>
            <div className="section-divider mx-auto w-32 mb-8"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transform your organization with proven strategies and frameworks for building high-performance teams and achieving smooth scaling.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) =>
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}>

                <Card className="h-full hover:shadow-xl transition-shadow duration-300 bg-white">
                  <CardHeader>
                    <CardTitle className="text-2xl font-bold text-gray-900">
                      {service.title}
                    </CardTitle>
                    <div className="section-divider"></div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 mb-6">
                      {service.description}
                    </p>
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, featureIndex) =>
                    <li key={featureIndex} className="flex items-start">
                          <span className="text-[#01ab6b] mr-2">•</span>
                          <span className="text-gray-700">{feature}</span>
                        </li>
                    )}
                    </ul>
                    <Button asChild className="bg-[#01ab6b] hover:bg-[#018a56] text-white rounded-full w-full">
                      <Link to="/contact">Learn More</Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <div className="section-divider"></div>

      {/* CTA Section */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}>

            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Ready to Transform Your Organization?
            </h2>
            <div className="section-divider mx-auto w-32 mb-8"></div>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Let's discuss how we can help you build a high-performance organization and achieve smooth scaling.
            </p>
            <Button asChild className="bg-[#01ab6b] hover:bg-[#018a56] text-white rounded-full px-8">
              <Link to="/contact">Get Started</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>);

};

export default ServicesPage;