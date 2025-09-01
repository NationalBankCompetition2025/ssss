import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const GalleryPage = () => {
  const galleryItems = [
  {
    title: "Crypto.com Leadership Workshop",
    description: "Strategic planning session with the executive team",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&h=400&fit=crop",
    category: "Workshop"
  },
  {
    title: "Traveloka Team Alignment",
    description: "High-performance team building session",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop",
    category: "Team Building"
  },
  {
    title: "Scale-up Conference Keynote",
    description: "Presentation on organizational scaling strategies",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop",
    category: "Speaking"
  },
  {
    title: "CEO Masterclass Session",
    description: "Intensive leadership development program",
    image: "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=600&h=400&fit=crop",
    category: "Training"
  },
  {
    title: "PropertyGuru Advisory Meeting",
    description: "Strategic advisory session with senior leadership",
    image: "https://images.unsplash.com/photo-1577791464704-3bbd2da56803?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3MTg3MTl8MHwxfHNlYXJjaHwxfHxBJTIwcGhvdG9ncmFwaCUyMHNob3djYXNpbmclMjBhJTIwcHJvZmVzc2lvbmFsJTIwc2V0dGluZyUyQyUyMGxpa2VseSUyMGElMjBtZWV0aW5nJTIwb3IlMjBjb25mZXJlbmNlJTJDJTIwd2l0aCUyMGElMjBmb2N1cyUyMG9uJTIwc3RyYXRlZ2ljJTIwZGlzY3Vzc2lvbnMlMjBvciUyMGFkdmlzb3J5JTIwc2Vzc2lvbnMufGVufDB8fHx8MTc1NDYyMjg3OXww&ixlib=rb-4.1.0&q=80&w=200$w=600",
    category: "Advisory"
  },
  {
    title: "Innovation Workshop",
    description: "Collaborative innovation and strategy session",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&h=400&fit=crop",
    category: "Workshop"
  }];


  const categories = ["All", "Workshop", "Speaking", "Training", "Advisory", "Team Building"];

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
              Gallery
            </h1>
            <div className="section-divider mx-auto w-32 mb-8"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A visual journey through workshops, speaking engagements, and transformative organizational moments with industry leaders and scale-ups.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {galleryItems.map((item, index) =>
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}>

                <Card className="h-full hover:shadow-xl transition-all duration-300 bg-white overflow-hidden group">
                  <div className="relative overflow-hidden">
                    <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105" />

                    <div className="absolute top-4 left-4">
                      <span className="bg-[#01ab6b] text-white px-3 py-1 rounded-full text-sm font-medium">
                        {item.category}
                      </span>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-700">
                      {item.description}
                    </p>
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
              Ready to Create Your Success Story?
            </h2>
            <div className="section-divider mx-auto w-32 mb-8"></div>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Join the ranks of successful organizations that have transformed their performance with proven strategies.
            </p>
            <motion.a
              href="/contact"
              className="inline-block bg-[#01ab6b] hover:bg-[#018a56] text-white font-medium py-3 px-8 rounded-full transition-colors duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}>
              Get Started Today
            </motion.a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>);

};

export default GalleryPage;