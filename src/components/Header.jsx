import { useState, useRef, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Phone, ChevronDown } from 'lucide-react'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/blog', label: 'Blog' },
  { to: '/faq', label: 'FAQ' },
  { to: '/contact', label: 'Contact' },
]

const mobileExpandable = [
  {
    label: 'Areas We Serve',
    children: [
      { to: '/areas-we-serve/gainesville-va', label: 'Gainesville, VA' },
      { to: '/areas-we-serve/bristow-va', label: 'Bristow, VA' },
      { to: '/areas-we-serve/manassas-va', label: 'Manassas, VA' },
      { to: '/areas-we-serve/haymarket-va', label: 'Haymarket, VA' },
      { to: '/areas-we-serve/culpeper-va', label: 'Culpeper, VA' },
    ],
  },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [areasOpen, setAreasOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setMenuOpen(false)
    setAreasOpen(false)
  }, [pathname])

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <Link to="/" className="flex-shrink-0">
            <div className="flex flex-col leading-tight">
              <span className="text-sm md:text-base font-bold text-red-brand">Urgent Dental Care</span>
              <span className="text-xs md:text-sm font-semibold text-teal-brand">Smile Centers of America</span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  pathname === link.to ? 'text-teal-brand bg-teal-brand/5' : 'text-charcoal hover:text-teal-brand'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="tel:5403160994"
              className="hidden md:flex items-center gap-2 text-charcoal font-semibold hover:text-red-brand transition-colors text-sm"
            >
              <Phone className="w-4 h-4" />
              (540) 316-0994
            </a>

            <Link
              to="/contact"
              className="hidden md:inline-flex items-center px-5 py-2.5 bg-teal-brand text-white font-semibold rounded-lg hover:bg-teal-brand-dark transition-colors text-sm"
            >
              Book Appointment
            </Link>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2 text-charcoal"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg max-h-[80vh] overflow-y-auto">
          <nav className="px-4 py-4 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                  pathname === link.to ? 'bg-teal-brand/10 text-teal-brand' : 'text-charcoal hover:bg-gray-50'
                }`}
              >
                {link.label}
              </Link>
            ))}

            {mobileExpandable.map((section) => (
              <div key={section.label}>
                <button
                  onClick={() => setAreasOpen(!areasOpen)}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-base font-medium text-charcoal hover:bg-gray-50"
                >
                  {section.label}
                  <ChevronDown className={`w-4 h-4 transition-transform ${areasOpen ? 'rotate-180' : ''}`} />
                </button>
                {areasOpen && (
                  <div className="pl-6 space-y-1">
                    {section.children.map((child) => (
                      <Link
                        key={child.to}
                        to={child.to}
                        className="block px-4 py-2 text-sm text-gray-medium hover:text-teal-brand transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <Link
              to="/for-providers"
              className="block px-4 py-3 rounded-lg text-base font-medium text-charcoal hover:bg-gray-50"
            >
              For Providers
            </Link>

            <hr className="border-gray-100 my-2" />

            <a
              href="tel:5403160994"
              className="flex items-center gap-2 px-4 py-3 text-red-brand font-semibold"
            >
              <Phone className="w-4 h-4" />
              (540) 316-0994
            </a>
            <Link
              to="/contact"
              className="block text-center px-4 py-3 bg-teal-brand text-white font-semibold rounded-lg"
            >
              Book Appointment
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
