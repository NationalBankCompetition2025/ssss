import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';

interface TestimonialCardProps {
  quote: string;
  author: string;
  position: string;
  index?: number;
}

const TestimonialCard = ({ quote, author, position, index = 0 }: TestimonialCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}>

      <Card className="h-full bg-white shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
        <CardContent className="p-6">
          <div className="mb-4">
            <p className="text-gray-700 leading-relaxed italic">"{quote}"</p>
          </div>
          <div className="section-divider mb-4"></div>
          <div>
            <p className="font-semibold text-gray-900">{author}</p>
            <p className="text-sm text-[#01ab6b] font-medium">{position}</p>
          </div>
        </CardContent>
      </Card>
    </motion.div>);

};

export default TestimonialCard;