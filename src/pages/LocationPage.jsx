import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Phone, MapPin, Clock, CheckCircle, Navigation, Calendar } from 'lucide-react'
import { locations } from '../data/locations'
import { emergencyServices, generalServices } from '../data/services'

export default function LocationPage() {
  const { slug } = useParams()
  const location = locations.find(l => l.slug === slug)

  if (!location) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-charcoal mb-4">Location Not Found</h1>
          <Link to="/" className="text-teal-brand hover:underline">Go Home</Link>
        </div>
      </div>
    )
  }

  return (
    <>
      <Helmet>
        <title>{location.metaTitle}</title>
        <meta name="description" content={location.metaDescription} />
        <meta property="og:title" content={location.metaTitle} />
        <meta property="og:description" content={location.metaDescription} />
      </Helmet>

      {/* Hero */}
      <section className="bg-gradient-to-br from-teal-brand to-teal-brand-dark text-white py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight mb-4">{location.heroHeadline}</h1>
          <p className="text-lg text-white/80 mb-8">{location.heroSub}</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href="tel:5403160994" className="inline-flex items-center justify-center gap-2 bg-white text-teal-brand font-bold px-6 py-3 rounded-lg text-sm">
              <Phone className="w-4 h-4" /> Call (540) 316-0994
            </a>
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 border-2 border-white text-white font-bold px-6 py-3 rounded-lg text-sm">
              <Calendar className="w-4 h-4" /> Book Appointment
            </Link>
          </div>
        </div>
      </section>

      {/* Intro + Info */}
      <section className="py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-gray-medium leading-relaxed mb-8 text-base">{location.intro}</p>

          {/* Quick Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
            <div className="p-5 rounded-xl bg-teal-brand/5 border border-teal-brand/20 text-center">
              <Navigation className="w-6 h-6 text-teal-brand mx-auto mb-2" />
              <p className="font-bold text-charcoal text-sm">{location.distance} away</p>
              <p className="text-xs text-gray-medium">from {location.town}</p>
            </div>
            <div className="p-5 rounded-xl bg-teal-brand/5 border border-teal-brand/20 text-center">
              <Clock className="w-6 h-6 text-teal-brand mx-auto mb-2" />
              <p className="font-bold text-charcoal text-sm">Open 7 Days</p>
              <p className="text-xs text-gray-medium">9AM - 9PM Daily</p>
            </div>
            <div className="p-5 rounded-xl bg-red-brand/5 border border-red-brand/20 text-center">
              <Phone className="w-6 h-6 text-red-brand mx-auto mb-2" />
              <p className="font-bold text-charcoal text-sm">Same-Day Emergency</p>
              <p className="text-xs text-gray-medium">Walk-ins welcome</p>
            </div>
          </div>

          {/* Why Choose Us */}
          <h2 className="text-2xl font-bold text-charcoal mb-6">Why {location.town} Residents Choose Us</h2>
          <ul className="space-y-3 mb-8">
            {location.whyUs.map((item, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-charcoal">
                <CheckCircle className="w-5 h-5 text-teal-brand flex-shrink-0 mt-0.5" />
                {item}
              </li>
            ))}
          </ul>

          <p className="text-gray-medium leading-relaxed mb-12">{location.localContext}</p>

          {/* Services */}
          <h2 className="text-2xl font-bold text-charcoal mb-6">Services Available for {location.town} Patients</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <div>
              <h3 className="font-bold text-red-brand mb-3 text-sm">Emergency Services</h3>
              <ul className="space-y-2">
                {emergencyServices.map(s => (
                  <li key={s.slug}>
                    <Link to={`/services/${s.slug}`} className="text-sm text-charcoal hover:text-red-brand transition-colors">&rarr; {s.shortTitle}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-bold text-teal-brand mb-3 text-sm">General Dentistry</h3>
              <ul className="space-y-2">
                {generalServices.map(s => (
                  <li key={s.slug}>
                    <Link to={`/services/${s.slug}`} className="text-sm text-charcoal hover:text-teal-brand transition-colors">&rarr; {s.shortTitle}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Directions */}
          <div className="bg-gray-light rounded-2xl p-6 md:p-8 mb-12">
            <h2 className="text-xl font-bold text-charcoal mb-3 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-teal-brand" /> Directions from {location.town}
            </h2>
            <p className="text-sm text-gray-medium leading-relaxed mb-4">{location.directions}</p>
            <p className="text-sm font-semibold text-charcoal">294 W Lee Hwy, Suite #201, Warrenton, VA 20186</p>
          </div>

          {/* CTA */}
          <div className="bg-teal-brand rounded-2xl p-8 text-white text-center">
            <h2 className="text-xl font-bold mb-2">{location.town} Dental Patient? Schedule Today.</h2>
            <p className="text-white/80 mb-6 text-sm">Same-day appointments available. We are open 7 days a week.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="tel:5403160994" className="inline-flex items-center justify-center gap-2 bg-white text-teal-brand font-bold px-6 py-3 rounded-lg text-sm">
                <Phone className="w-4 h-4" /> (540) 316-0994
              </a>
              <Link to="/contact" className="inline-flex items-center justify-center border-2 border-white text-white font-bold px-6 py-3 rounded-lg text-sm">
                Book Online
              </Link>
            </div>
          </div>

          {/* Other locations */}
          <div className="mt-16">
            <h2 className="text-xl font-bold text-charcoal mb-6">We Also Serve</h2>
            <div className="flex flex-wrap gap-3">
              {locations.filter(l => l.slug !== slug).map(l => (
                <Link key={l.slug} to={`/areas-we-serve/${l.slug}`} className="px-4 py-2 bg-gray-light rounded-lg text-sm font-medium text-charcoal hover:bg-teal-brand/10 transition-colors">
                  {l.town}, VA
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
