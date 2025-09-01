import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Section Divider */}
        <div className="section-divider mb-12"></div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo */}
          <div>
            <Link to="/" className="flex items-center mb-4">
              <h3 className="text-2xl brand-name text-white">Williamndut</h3>
            </Link>
          </div>

          {/* Menu */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Menu</h3>
            <nav className="space-y-2">
              <Link to="/" className="block text-gray-300 hover:text-[#01ab6b] transition-colors">
                Home
              </Link>
              <Link to="/about" className="block text-gray-300 hover:text-[#01ab6b] transition-colors">
                About
              </Link>
              <Link to="/book" className="block text-gray-300 hover:text-[#01ab6b] transition-colors">
                Book
              </Link>
              <Link to="/media" className="block text-gray-300 hover:text-[#01ab6b] transition-colors">
                Media
              </Link>
            </nav>
          </div>

          {/* Work With Rob */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Work With Rob</h3>
            <nav className="space-y-2">
              <Link to="/services" className="block text-gray-300 hover:text-[#01ab6b] transition-colors">
                Top Team Workshop
              </Link>
              <Link to="/services" className="block text-gray-300 hover:text-[#01ab6b] transition-colors">
                CEO Masterclass
              </Link>
              <Link to="/speaking" className="block text-gray-300 hover:text-[#01ab6b] transition-colors">
                Keynote
              </Link>
              <a
                href="https://trellis.partners/"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-gray-300 hover:text-[#01ab6b] transition-colors">

                Trellis Partners
              </a>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <nav className="space-y-2">
              <a
                href="mailto:info@robbier.com"
                className="block text-gray-300 hover:text-[#01ab6b] transition-colors">

                info@robbier.com
              </a>
              <a
                href="https://www.linkedin.com/in/robbier/"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-gray-300 hover:text-[#01ab6b] transition-colors">

                LinkedIn
              </a>
              <a
                href="https://robbier.substack.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-gray-300 hover:text-[#01ab6b] transition-colors">

                Blog
              </a>
              <Link to="/privacy" className="block text-gray-300 hover:text-[#01ab6b] transition-colors">
                Privacy Policy
              </Link>
            </nav>
          </div>
        </div>
      </div>
    </footer>);

};

export default Footer;