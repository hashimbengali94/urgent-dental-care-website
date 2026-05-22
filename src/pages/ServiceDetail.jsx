import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Phone, ArrowLeft, CheckCircle, ChevronDown, ChevronUp, Calendar } from 'lucide-react'
import { allServices, emergencyServices, generalServices } from '../data/services'
import { useState } from 'react'

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border border-gray-200 rounded-lg">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between p-4 text-left">
        <span className="font-semibold text-charcoal text-sm pr-4">{q}</span>
        {open ? <ChevronUp className="w-4 h-4 text-gray-medium flex-shrink-0" /> : <ChevronDown className="w-4 h-4 text-gray-medium flex-shrink-0" />}
      </button>
      {open && <div className="px-4 pb-4 text-sm text-gray-medium leading-relaxed">{a}</div>}
    </div>
  )
}

export default function ServiceDetail() {
  const { slug } = useParams()
  const service = allServices.find(s => s.slug === slug)

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-charcoal mb-4">Service Not Found</h1>
          <Link to="/services" className="text-teal-brand hover:underline">View all services</Link>
        </div>
      </div>
    )
  }

  const isEmergency = emergencyServices.some(s => s.slug === slug)
  const accent = isEmergency ? 'red' : 'teal'
  const accentBg = isEmergency ? 'bg-red-brand' : 'bg-teal-brand'
  const accentText = isEmergency ? 'text-red-brand' : 'text-teal-brand'
  const accentBgLight = isEmergency ? 'bg-red-brand/10' : 'bg-teal-brand/10'
  const relatedServices = (isEmergency ? emergencyServices : generalServices).filter(s => s.slug !== slug).slice(0, 4)

  const faqSchema = service.faqs ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: service.faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  } : null

  return (
    <>
      <Helmet>
        <title>{service.metaTitle}</title>
        <meta name="description" content={service.metaDescription} />
        <meta property="og:title" content={service.metaTitle} />
        <meta property="og:description" content={service.metaDescription} />
        {faqSchema && <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>}
      </Helmet>

      {/* Hero */}
      <section className={`${accentBg} text-white py-16 md:py-20`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/services" className="inline-flex items-center gap-1 text-white/70 hover:text-white text-sm mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> All Services
          </Link>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight mb-4">{service.heroHeadline}</h1>
          <p className="text-lg text-white/80 mb-8">{service.heroSub}</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href="tel:5403160994" className="inline-flex items-center justify-center gap-2 bg-white text-charcoal font-bold px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors text-sm">
              <Phone className="w-4 h-4" /> Call (540) 316-0994
            </a>
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 border-2 border-white text-white font-bold px-6 py-3 rounded-lg hover:bg-white/10 transition-colors text-sm">
              <Calendar className="w-4 h-4" /> Book Appointment
            </Link>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose max-w-none">
            {service.fullContent.map((p, i) => (
              <p key={i} className="text-gray-medium leading-relaxed mb-6">{p}</p>
            ))}
          </div>

          {/* What to Expect */}
          {service.whatToExpect && (
            <div className={`mt-12 p-6 md:p-8 rounded-2xl ${accentBgLight}`}>
              <h2 className={`text-xl font-bold ${accentText} mb-4`}>What to Expect</h2>
              <ul className="space-y-3">
                {service.whatToExpect.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-charcoal">
                    <CheckCircle className={`w-5 h-5 ${accentText} flex-shrink-0 mt-0.5`} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* FAQs */}
          {service.faqs && service.faqs.length > 0 && (
            <div className="mt-12">
              <h2 className="text-xl font-bold text-charcoal mb-6">Frequently Asked Questions</h2>
              <div className="space-y-3">
                {service.faqs.map((faq, i) => (
                  <FAQItem key={i} q={faq.q} a={faq.a} />
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <div className={`mt-12 ${accentBg} rounded-2xl p-8 text-white text-center`}>
            <h2 className="text-xl font-bold mb-2">Ready to Get Started?</h2>
            <p className="text-white/80 mb-6 text-sm">Call us or book online. Same-day appointments available 7 days a week.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="tel:5403160994" className="inline-flex items-center justify-center gap-2 bg-white text-charcoal font-bold px-6 py-3 rounded-lg text-sm">
                <Phone className="w-4 h-4" /> (540) 316-0994
              </a>
              <Link to="/contact" className="inline-flex items-center justify-center border-2 border-white text-white font-bold px-6 py-3 rounded-lg text-sm">
                Book Online
              </Link>
            </div>
          </div>

          {/* Related Services */}
          <div className="mt-16">
            <h2 className="text-xl font-bold text-charcoal mb-6">Related Services</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relatedServices.map(s => (
                <Link key={s.slug} to={`/services/${s.slug}`} className={`p-4 rounded-xl border ${isEmergency ? 'border-red-brand/20 hover:border-red-brand/40' : 'border-teal-brand/20 hover:border-teal-brand/40'} transition-colors`}>
                  <h3 className="font-semibold text-charcoal text-sm">{s.shortTitle}</h3>
                  <p className="text-xs text-gray-medium mt-1 line-clamp-2">{s.shortDesc}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
