import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    contactNumber: '',
    email: '',
    organization: '',
    position: '',
    city: '',
    learnMore: '',
    otherQuestions: '',
    agreeToPrivacy: false
  });

  const { toast } = useToast();

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.agreeToPrivacy) {
      toast({
        title: "Privacy Policy Required",
        description: "Please agree to the Privacy Policy to continue.",
        variant: "destructive"
      });
      return;
    }

    // Here you would typically send the form data to your backend
    toast({
      title: "Message Sent!",
      description: "Thank you for your message. We'll get back to you soon!"
    });

    // Reset form
    setFormData({
      fullName: '',
      contactNumber: '',
      email: '',
      organization: '',
      position: '',
      city: '',
      learnMore: '',
      otherQuestions: '',
      agreeToPrivacy: false
    });
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Contact Form Section */}
      <section className="bg-gray-100 py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}>

              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
                <span className="block">Get in Touch</span>
                <span className="block">and Let's Talk</span>
              </h1>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}>

              <div className="bg-slate-800 p-8 rounded-lg shadow-lg">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Full Name */}
                  <div>
                    <Input
                      type="text"
                      placeholder="Full Name"
                      value={formData.fullName}
                      onChange={(e) => handleInputChange('fullName', e.target.value)}
                      required
                      className="bg-white border-gray-300" />

                  </div>

                  {/* Contact Number and Email */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      type="tel"
                      placeholder="Contact Number"
                      value={formData.contactNumber}
                      onChange={(e) => handleInputChange('contactNumber', e.target.value)}
                      required
                      className="bg-white border-gray-300" />

                    <Input
                      type="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      required
                      className="bg-white border-gray-300" />

                  </div>

                  {/* Organization and Position */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      type="text"
                      placeholder="Organization"
                      value={formData.organization}
                      onChange={(e) => handleInputChange('organization', e.target.value)}
                      required
                      className="bg-white border-gray-300" />

                    <Input
                      type="text"
                      placeholder="Position"
                      value={formData.position}
                      onChange={(e) => handleInputChange('position', e.target.value)}
                      required
                      className="bg-white border-gray-300" />

                  </div>

                  {/* City */}
                  <div>
                    <Input
                      type="text"
                      placeholder="City"
                      value={formData.city}
                      onChange={(e) => handleInputChange('city', e.target.value)}
                      required
                      className="bg-white border-gray-300" />

                  </div>

                  {/* Learn More Select */}
                  <div>
                    <Select onValueChange={(value) => handleInputChange('learnMore', value)}>
                      <SelectTrigger className="bg-white border-gray-300">
                        <SelectValue placeholder="I would like to learn more about:" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="keynotes">Rob's Keynotes</SelectItem>
                        <SelectItem value="masterclass">CEO Masterclass</SelectItem>
                        <SelectItem value="workshops">Workshops</SelectItem>
                        <SelectItem value="advisory">Advisory</SelectItem>
                        <SelectItem value="media">Media / Podcast enquiry</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Other Questions */}
                  <div>
                    <Textarea
                      placeholder="Other questions?"
                      value={formData.otherQuestions}
                      onChange={(e) => handleInputChange('otherQuestions', e.target.value)}
                      className="bg-white border-gray-300 min-h-[120px]" />

                  </div>

                  {/* Privacy Policy Checkbox */}
                  <div className="flex items-start space-x-2">
                    <Checkbox
                      id="privacy"
                      checked={formData.agreeToPrivacy}
                      onCheckedChange={(checked) => handleInputChange('agreeToPrivacy', checked as boolean)} />

                    <Label htmlFor="privacy" className="text-white text-sm leading-relaxed">
                      I HAVE READ AND AGREED TO THE PRIVACY POLICY.
                    </Label>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white rounded-full py-3 font-semibold">

                    Submit
                  </Button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>);

};

export default ContactPage;