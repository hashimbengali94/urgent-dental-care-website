import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import {
  Zap, Scissors, AlertTriangle, Heart,
  Pill, CircleAlert, Crown, Stethoscope,
  Sparkles, Palette, Gem, SmilePlus,
  CircleDot, Star, Eye, Scan, ArrowRight,
} from 'lucide-react'
import { emergencyServices, generalServices } from '../data/services'

const iconMap = {
  Zap, Scissors, AlertTriangle, Heart, Pill, CircleAlert, Crown, Stethoscope,
  Sparkles, Palette, Gem, SmilePlus, CircleDot, Star, Eye, Scan,
}

function ServiceSection({ title, badge, services, accentColor }) {
  const borderClass = accentColor === 'red' ? 'border-red-brand/20 hover:border-red-brand/40' : 'border-teal-brand/20 hover:border-teal-brand/40'
  const iconBg = accentColor === 'red' ? 'bg-red-brand/10 text-red-brand' : 'bg-teal-brand/10 text-teal-brand'
  const badgeBg = accentColor === 'red' ? 'bg-red-brand/10 text-red-brand' : 'bg-teal-brand/10 text-teal-brand'

  return (
    <section className="py-16 md:py-20">
      <div className="text-center mb-10">
        <span className={`inline-block px-3 py-1 ${badgeBg} text-xs font-semibold rounded-full mb-3`}>{badge}</span>
        <h2 className="text-2xl md:text-3xl font-bold text-charcoal">{title}</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {services.map((s) => {
          const Icon = iconMap[s.icon]
          return (
            <Link
              key={s.slug}
              to={`/services/${s.slug}`}
              className={`p-6 rounded-xl border ${borderClass} flex gap-4 transition-colors group`}
            >
              <div className={`w-10 h-10 rounded-lg ${iconBg} flex items-center justify-center flex-shrink-0`}>
                {Icon && <Icon className="w-5 h-5" />}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-charcoal mb-1 flex items-center justify-between">
                  {s.title}
                  <ArrowRight className={`w-4 h-4 ${accentColor === 'red' ? 'text-red-brand' : 'text-teal-brand'} opacity-0 group-hover:opacity-100 transition-opacity`} />
                </h3>
                <p className="text-sm text-gray-medium leading-relaxed">{s.shortDesc}</p>
              </div>
            </Link>
          )
        })}
      </div>
      <div className="text-center mt-8">
        <Link
          to="/contact"
          className={`inline-flex items-center px-6 py-3 ${accentColor === 'red' ? 'bg-red-brand hover:bg-red-brand-dark' : 'bg-teal-brand hover:bg-teal-brand-dark'} text-white font-semibold rounded-lg transition-colors text-sm`}
        >
          Book an Appointment
        </Link>
      </div>
    </section>
  )
}

export default function Services() {
  return (
    <>
      <Helmet>
        <title>Dental Services in Warrenton VA | Urgent & General Care</title>
        <meta name="description" content="Full range of dental services in Warrenton VA. Emergency dentist for toothaches, extractions, broken teeth. Family care including cleanings, crowns, and whitening." />
      </Helmet>

      <div className="bg-gradient-to-br from-charcoal to-gray-800 text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4">Our Dental Services</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            From urgent emergencies to routine cleanings, Dr. Ahmad and his team provide comprehensive dental care for the whole family.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ServiceSection
          title="Dental Emergency? We See You Today."
          badge="EMERGENCY CARE"
          services={emergencyServices}
          accentColor="red"
        />

        <hr className="border-gray-200" />

        <ServiceSection
          title="Complete Family Dental Care"
          badge="FAMILY DENTISTRY"
          services={generalServices}
          accentColor="teal"
        />
      </div>
    </>
  )
}
