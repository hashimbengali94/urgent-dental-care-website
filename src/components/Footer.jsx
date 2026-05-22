import { Link } from 'react-router-dom'
import { Phone, MapPin, Clock, ExternalLink } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="mb-4">
              <p className="text-lg font-bold text-red-brand">Urgent Dental Care</p>
              <p className="text-sm font-semibold text-teal-brand">Smile Centers of America</p>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Emergency and family dental care in Warrenton, VA. Open 7 days a week for your convenience.
            </p>
          </div>

          <div>
            <h3 className="text-base font-semibold mb-4">Quick Links</h3>
            <nav className="space-y-2">
              <Link to="/" className="block text-gray-400 hover:text-white transition-colors text-sm">Home</Link>
              <Link to="/about" className="block text-gray-400 hover:text-white transition-colors text-sm">About</Link>
              <Link to="/services" className="block text-gray-400 hover:text-white transition-colors text-sm">Services</Link>
              <Link to="/blog" className="block text-gray-400 hover:text-white transition-colors text-sm">Blog</Link>
              <Link to="/faq" className="block text-gray-400 hover:text-white transition-colors text-sm">FAQ</Link>
              <Link to="/contact" className="block text-gray-400 hover:text-white transition-colors text-sm">Contact</Link>
              <Link to="/for-providers" className="block text-gray-400 hover:text-white transition-colors text-sm">For Providers</Link>
              <Link to="/privacy-policy" className="block text-gray-400 hover:text-white transition-colors text-sm">Privacy Policy</Link>
            </nav>
          </div>

          <div>
            <h3 className="text-base font-semibold mb-4">Areas We Serve</h3>
            <nav className="space-y-2">
              <Link to="/areas-we-serve/gainesville-va" className="block text-gray-400 hover:text-white transition-colors text-sm">Gainesville, VA</Link>
              <Link to="/areas-we-serve/bristow-va" className="block text-gray-400 hover:text-white transition-colors text-sm">Bristow, VA</Link>
              <Link to="/areas-we-serve/manassas-va" className="block text-gray-400 hover:text-white transition-colors text-sm">Manassas, VA</Link>
              <Link to="/areas-we-serve/haymarket-va" className="block text-gray-400 hover:text-white transition-colors text-sm">Haymarket, VA</Link>
              <Link to="/areas-we-serve/culpeper-va" className="block text-gray-400 hover:text-white transition-colors text-sm">Culpeper, VA</Link>
            </nav>
          </div>

          <div>
            <h3 className="text-base font-semibold mb-4">Contact Info</h3>
            <div className="space-y-3 text-sm text-gray-400">
              <a href="tel:5403160994" className="flex items-start gap-2 hover:text-white transition-colors">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                (540) 316-0994
              </a>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                294 W Lee Hwy, Suite #201, Warrenton, VA 20186
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 mt-0.5 flex-shrink-0" />
                Mon-Sun: 9AM-9PM
              </div>
              <a
                href="https://www.instagram.com/urgentdentalcareus"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:text-white transition-colors"
              >
                <ExternalLink className="w-4 h-4 flex-shrink-0" />
                @urgentdentalcareus
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-10 pt-8 text-center text-xs text-gray-500">
          &copy; {new Date().getFullYear()} Dr. Anwar Ahmad | Urgent Dental Care &amp; Smile Centers of America | Warrenton, VA
        </div>
      </div>
    </footer>
  )
}
