import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navigation = [
  { name: 'About', href: '/about' },
  { name: 'Book', href: '/book' },
  { name: 'Contact Me', href: '/contact' },
  { name: 'Media', href: '/media' },
  { name: 'Services', href: '/services' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Testimony', href: '/testimony' },
  { name: 'Client', href: '/client' }];


  return (
    <header className="bg-white/95 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-6">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <h1 className="text-3xl font-bold brand-name text-gray-900 tracking-tight">William Ndut</h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navigation.map((item) =>
            <Link
              key={item.name}
              to={item.href}
              className={`text-sm font-medium transition-all duration-200 px-3 py-2 rounded-md ${
              location.pathname === item.href ?
              'text-[#01ab6b] bg-[#01ab6b]/10' :
              'text-gray-700 hover:text-[#01ab6b] hover:bg-gray-50'}`
              }>

                {item.name}
              </Link>
            )}
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-md hover:bg-gray-100 transition-colors duration-200"
            aria-label="Toggle menu">

            {isOpen ?
            <X className="h-6 w-6 text-gray-700" /> :

            <Menu className="h-6 w-6 text-gray-700" />
            }
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen &&
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-gray-200 bg-white">

              <div className="py-4 space-y-2">
                {navigation.map((item) =>
              <Link
                key={item.name}
                to={item.href}
                className={`block text-sm font-medium transition-all duration-200 px-3 py-3 rounded-md mx-2 ${
                location.pathname === item.href ?
                'text-[#01ab6b] bg-[#01ab6b]/10' :
                'text-gray-700 hover:text-[#01ab6b] hover:bg-gray-50'}`
                }
                onClick={() => setIsOpen(false)}>

                    {item.name}
                  </Link>
              )}
              </div>
            </motion.nav>
          }
        </AnimatePresence>
      </div>
    </header>);

};

export default Header;