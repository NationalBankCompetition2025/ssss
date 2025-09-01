import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const ClientPage = () => {
  const clients = [
  {
    name: "Crypto.com",
    description: "Leading cryptocurrency platform that became a unicorn during our collaboration.",
    logo: "https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=200&h=200&fit=crop",
    sector: "FinTech",
    stage: "Unicorn",
    challenge: "Scaling operations globally while maintaining performance standards",
    outcome: "Achieved seamless international expansion with 300% team growth"
  },
  {
    name: "Traveloka",
    description: "Southeast Asia's leading travel platform with millions of users.",
    logo: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=200&h=200&fit=crop",
    sector: "Travel Tech",
    stage: "Unicorn",
    challenge: "Building resilient teams during rapid market expansion",
    outcome: "Enhanced organizational agility and market responsiveness by 250%"
  },
  {
    name: "PropertyGuru",
    description: "Asia's premier property technology company and market leader.",
    logo: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=200&h=200&fit=crop",
    sector: "PropTech",
    stage: "Scale-up",
    challenge: "Leadership alignment across multiple regional markets",
    outcome: "Unified leadership vision resulting in 40% faster decision-making"
  },
  {
    name: "NinjaVan",
    description: "Leading logistics and delivery platform serving Southeast Asia.",
    logo: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=200&h=200&fit=crop",
    sector: "Logistics",
    stage: "Scale-up",
    challenge: "Operational excellence during hyper-growth phase",
    outcome: "Optimized operational efficiency with 60% improvement in delivery metrics"
  },
  {
    name: "Kredivo",
    description: "Indonesia's leading digital lending and buy-now-pay-later platform.",
    logo: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=200&h=200&fit=crop",
    sector: "FinTech",
    stage: "Scale-up",
    challenge: "Building high-trust teams in a regulated environment",
    outcome: "Established robust governance framework with 95% compliance rating"
  },
  {
    name: "Ajaib",
    description: "Indonesia's fastest-growing investment platform democratizing access to capital markets.",
    logo: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=200&h=200&fit=crop",
    sector: "FinTech",
    stage: "Scale-up",
    challenge: "Maintaining innovation pace while scaling customer operations",
    outcome: "Balanced innovation and operations with 200% user growth"
  },
  {
    name: "Trax Retail",
    description: "Global leader in retail execution and analytics solutions.",
    logo: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=200&h=200&fit=crop",
    sector: "Retail Tech",
    stage: "Scale-up",
    challenge: "Global team coordination and performance optimization",
    outcome: "Implemented scalable frameworks supporting 50+ country operations"
  },
  {
    name: "Sparck",
    description: "Revolutionary fintech company acquired by Citigroup (Rob's own venture).",
    logo: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=200&h=200&fit=crop",
    sector: "FinTech",
    stage: "Acquired",
    challenge: "Building market-leading product and scaling for acquisition",
    outcome: "Successfully acquired by Citigroup with 10x return for investors"
  }];


  const sectors = ["All", "FinTech", "Travel Tech", "PropTech", "Logistics", "Retail Tech"];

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
              Our Clients
            </h1>
            <div className="section-divider mx-auto w-32 mb-8"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We've partnered with some of the world's most ambitious companies, helping them scale from startups to unicorns and beyond.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Success Stats */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}>

              <div className="text-4xl font-bold text-[#01ab6b] mb-2">6</div>
              <div className="text-lg font-semibold text-gray-900">Unicorns</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}>

              <div className="text-4xl font-bold text-[#01ab6b] mb-2">1</div>
              <div className="text-lg font-semibold text-gray-900">Decacorn</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}>

              <div className="text-4xl font-bold text-[#01ab6b] mb-2">40+</div>
              <div className="text-lg font-semibold text-gray-900">Scale-ups</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}>

              <div className="text-4xl font-bold text-[#01ab6b] mb-2">$21B+</div>
              <div className="text-lg font-semibold text-gray-900">Total Value</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Clients Grid */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {clients.map((client, index) =>
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}>

                <Card className="h-full hover:shadow-xl transition-all duration-300 bg-white">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <img
                      src={client.logo}
                      alt={client.name}
                      className="w-16 h-16 rounded-lg object-cover mr-4" />

                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{client.name}</h3>
                        <div className="flex gap-2 mt-1">
                          <span className="bg-[#01ab6b] text-white px-2 py-1 rounded-full text-xs font-medium">
                            {client.sector}
                          </span>
                          <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs font-medium">
                            {client.stage}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-gray-700 mb-4">
                      {client.description}
                    </p>

                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-900 mb-1">Challenge:</h4>
                      <p className="text-sm text-gray-600 mb-2">{client.challenge}</p>
                      
                      <h4 className="font-semibold text-gray-900 mb-1">Outcome:</h4>
                      <p className="text-sm text-[#01ab6b] font-medium">{client.outcome}</p>
                    </div>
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
              Ready to Join Our Success Stories?
            </h2>
            <div className="section-divider mx-auto w-32 mb-8"></div>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Let's discuss how we can help your organization achieve breakthrough performance and sustainable scaling.
            </p>
            <Button asChild className="bg-[#01ab6b] hover:bg-[#018a56] text-white rounded-full px-8">
              <Link to="/contact">Start Your Transformation</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>);

};

export default ClientPage;