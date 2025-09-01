import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const MediaPage = () => {
  const articles = [
  {
    image: "https://newoaks.s3.us-west-1.amazonaws.com/NewOaks/5500/c5754705-b378-4152-beb0-0197e11e871a.png",
    title: "The 3 Stages a CEO of a Scaling Company has to Go Through",
    author: "Rob Bier",
    date: "February 19, 2024",
    url: "https://startupsmagazine.co.uk/article-3-stages-ceo-scaling-company-has-go-through"
  },
  {
    image: "https://newoaks.s3.us-west-1.amazonaws.com/NewOaks/5500/7e2fff90-ecbc-472f-9c0a-62bc014d428a.png",
    title: "Three things every scaling CEO needs to do to be successful",
    author: "CEO Insider",
    date: "January 23, 2024",
    url: "https://ceoworld.biz/2024/01/23/three-things-every-scaling-ceo-needs-to-do-to-be-successful/"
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
              Media & Insights
            </h1>
            <div className="section-divider mx-auto w-32 mb-8"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore thought leadership articles, insights, and media coverage featuring proven strategies for scaling high-performance organizations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Articles Section */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {articles.map((article, index) =>
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}>

                <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300">
                  <div className="aspect-video bg-gray-200">
                    <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover" />

                  </div>
                  <CardContent className="p-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                      {article.title}
                    </h2>
                    <div className="mb-4">
                      <p className="font-semibold text-gray-900">{article.author}</p>
                      <p className="text-sm text-gray-500">{article.date}</p>
                    </div>
                    <Button asChild className="bg-orange-500 hover:bg-orange-600 text-white rounded-full">
                      <a href={article.url} target="_blank" rel="noopener noreferrer">
                        Read More
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>);

};

export default MediaPage;