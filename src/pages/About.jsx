import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Phone, Heart, Shield, Clock, Users, Star, Stethoscope } from 'lucide-react'

const values = [
  { icon: Heart, title: 'Honest Care', desc: 'Dr. Ahmad never upsells unnecessary procedures. He tells you what you need, nothing more.' },
  { icon: Users, title: 'Patient Like Family', desc: 'We treat every patient the way we would treat our own family - with warmth and respect.' },
  { icon: Shield, title: 'Gentle & Patient', desc: 'Dental anxiety is real. We take our time with nervous patients and never rush.' },
  { icon: Clock, title: 'Always Available', desc: 'Open 7 days a week, 9AM to 9PM. Dental pain does not wait, and neither do we.' },
  { icon: Stethoscope, title: 'Experienced', desc: 'Years of experience in both general and emergency dentistry for patients of all ages.' },
  { icon: Star, title: '5-Star Rated', desc: 'Our patients consistently rate us 5 stars for quality of care, honesty, and compassion.' },
]

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Dr. Anwar Ahmad | Urgent Dental Care Warrenton VA</title>
        <meta name="description" content="Meet Dr. Anwar Ahmad, DDS - your honest, compassionate dentist in Warrenton VA. Open 7 days a week. Learn about our practice and values." />
      </Helmet>

      <div className="bg-gradient-to-br from-charcoal to-gray-800 text-white py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4">About Our Practice</h1>
          <p className="text-lg text-gray-300">Honest, compassionate dental care for the Warrenton community.</p>
        </div>
      </div>

      {/* Dr. Ahmad Bio */}
      <section className="py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="md:flex gap-10 items-start">
            <div className="w-40 h-40 bg-gradient-to-br from-teal-brand to-teal-brand-dark rounded-2xl flex-shrink-0 flex items-center justify-center mb-8 md:mb-0 mx-auto md:mx-0">
              <span className="text-white text-5xl font-bold">AA</span>
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-charcoal mb-2">Dr. Anwar Ahmad, DDS</h2>
              <p className="text-teal-brand font-semibold mb-6">General & Emergency Dentist</p>
              <div className="space-y-4 text-gray-medium leading-relaxed">
                <p>Dr. Anwar Ahmad founded Urgent Dental Care with a simple mission: provide honest, affordable dental care to the Warrenton community - and be there when people need it most.</p>
                <p>Too many dental practices push unnecessary treatments, keep limited hours, and rush patients through appointments. Dr. Ahmad takes a different approach. He listens carefully, explains your options clearly, and only recommends what you truly need. If a tooth can be saved with a filling, he will not push for a crown. If you do not need a procedure, he will tell you.</p>
                <p>Dr. Ahmad has a special understanding of patients who deal with dental anxiety. He takes extra time with nervous patients, explains every step before it happens, and never makes anyone feel judged for putting off dental care. Many patients who avoided the dentist for years have found a dental home with Dr. Ahmad.</p>
                <p>He keeps the practice open 7 days a week, 9AM to 9PM, because he knows dental emergencies and busy schedules do not respect office hours. Whether it is a Saturday night toothache or a Tuesday afternoon cleaning, Dr. Ahmad and his team are here for you.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-20 bg-gray-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-bold text-charcoal text-center mb-10">What Sets Us Apart</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-white p-6 rounded-xl border border-gray-100">
                <div className="w-10 h-10 bg-teal-brand/10 rounded-lg flex items-center justify-center mb-4">
                  <v.icon className="w-5 h-5 text-teal-brand" />
                </div>
                <h3 className="font-bold text-charcoal mb-2">{v.title}</h3>
                <p className="text-sm text-gray-medium leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-charcoal mb-6">Our Mission</h2>
          <p className="text-gray-medium leading-relaxed text-lg mb-8">
            To provide honest, compassionate dental care that is accessible to everyone in our community - regardless of insurance status, financial situation, or when the pain strikes. We believe quality dental care is a right, not a luxury.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="tel:5403160994" className="inline-flex items-center justify-center gap-2 bg-teal-brand text-white font-bold px-6 py-3 rounded-lg text-sm hover:bg-teal-brand-dark transition-colors">
              <Phone className="w-4 h-4" /> Call (540) 316-0994
            </a>
            <Link to="/contact" className="inline-flex items-center justify-center border-2 border-teal-brand text-teal-brand font-bold px-6 py-3 rounded-lg text-sm hover:bg-teal-brand/5 transition-colors">
              Book an Appointment
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
