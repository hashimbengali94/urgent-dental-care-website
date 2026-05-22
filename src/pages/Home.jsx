import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import {
  Phone, Clock, CalendarCheck, Shield, Star,
  Zap, Scissors, AlertTriangle, Heart,
  Pill, CircleAlert, Crown, Stethoscope,
  Sparkles, BriefcaseMedical, Eye,
  Scan, SmilePlus, Palette, Gem, CircleDot,
} from 'lucide-react'
import ServiceCard from '../components/ServiceCard'
import ReviewCard from '../components/ReviewCard'
import BookingForm from '../components/BookingForm'

const emergencyServices = [
  { icon: Zap, title: 'Toothache / Pain Relief' },
  { icon: Scissors, title: 'Tooth Extractions' },
  { icon: AlertTriangle, title: 'Broken / Chipped Tooth' },
  { icon: Heart, title: 'Root Canals' },
  { icon: Pill, title: 'Abscess Treatment' },
  { icon: CircleAlert, title: 'Swollen Jaw' },
  { icon: Crown, title: 'Re-cement Crown' },
  { icon: Stethoscope, title: 'Pre-Surgery Treatment' },
]

const generalServices = [
  { icon: Sparkles, title: 'Teeth Cleaning' },
  { icon: Palette, title: 'Cosmetic Fillings' },
  { icon: Gem, title: 'Crowns & Bridges' },
  { icon: SmilePlus, title: 'Dentures' },
  { icon: CircleDot, title: 'Cavity Treatment' },
  { icon: Star, title: 'Teeth Whitening' },
  { icon: Eye, title: 'Dental Exams' },
  { icon: Scan, title: 'X-Rays & Diagnostics' },
]

const reviews = [
  { quote: 'Best dental experience I\'ve had in a long time. Helped ease my phobia of the dentist.', author: 'Ivy Meadows' },
  { quote: 'Got me out of pain on a Saturday.', author: 'Joe White' },
  { quote: 'Honest and trustworthy. Fast and efficient. This is the office to go to.', author: 'Amanda Tucker' },
  { quote: 'Doesn\'t upsell you like others. Treats us like family!', author: 's G' },
  { quote: 'I have never been more comfortable. He has me as a patient for life.', author: 'David Homan' },
]

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Emergency Dentist & Family Dental Care | Warrenton, VA | Dr. Ahmad</title>
        <meta name="description" content="Emergency dentist in Warrenton VA open 7 days a week, 9AM-9PM. Same-day appointments for dental emergencies. Family dental care by Dr. Anwar Ahmad, DDS." />
      </Helmet>

      {/* Dual Hero */}
      <section className="grid grid-cols-1 md:grid-cols-2">
        <div className="bg-red-brand text-white px-6 md:px-12 py-16 md:py-24 flex flex-col justify-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight mb-4">
            Dental Emergency in Warrenton?<br />
            <span className="text-white/90">We're Open Right Now.</span>
          </h1>
          <p className="text-lg text-white/80 mb-8">Same-day appointments. 7 days a week.</p>
          <a
            href="tel:5403160994"
            className="inline-flex items-center justify-center gap-2 bg-white text-red-brand font-bold px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors w-fit text-base"
          >
            <Phone className="w-5 h-5" />
            Call (540) 316-0994
          </a>
        </div>
        <div className="bg-teal-brand text-white px-6 md:px-12 py-16 md:py-24 flex flex-col justify-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight mb-4">
            Your Family Dentist<br />
            <span className="text-white/90">in Warrenton</span>
          </h2>
          <p className="text-lg text-white/80 mb-8">Cleanings, crowns, fillings &amp; more.</p>
          <a
            href="#booking"
            className="inline-flex items-center justify-center bg-white text-teal-brand font-bold px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors w-fit text-base"
          >
            Schedule Appointment
          </a>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-charcoal text-white py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm font-medium">
            <span className="flex items-center gap-2"><CalendarCheck className="w-4 h-4 text-teal-brand" /> Open 7 Days</span>
            <span className="flex items-center gap-2"><Clock className="w-4 h-4 text-teal-brand" /> 9AM-9PM Daily</span>
            <span className="flex items-center gap-2"><Zap className="w-4 h-4 text-amber-400" /> Same-Day Appointments</span>
            <span className="flex items-center gap-2"><Shield className="w-4 h-4 text-teal-brand" /> Medicaid Accepted</span>
            <span className="flex items-center gap-2"><Star className="w-4 h-4 fill-amber-400 text-amber-400" /> 5.0 Google Rating</span>
          </div>
        </div>
      </section>

      {/* Emergency Services */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-block px-3 py-1 bg-red-brand/10 text-red-brand text-xs font-semibold rounded-full mb-3">EMERGENCY CARE</span>
            <h2 className="text-2xl md:text-3xl font-bold text-charcoal">Dental Emergency? We See You Today.</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {emergencyServices.map((s) => (
              <ServiceCard key={s.title} icon={s.icon} title={s.title} accent="red" />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/services" className="text-red-brand font-semibold text-sm hover:underline">View all emergency services &rarr;</Link>
          </div>
        </div>
      </section>

      {/* General Dentistry Services */}
      <section className="py-16 md:py-20 bg-gray-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-block px-3 py-1 bg-teal-brand/10 text-teal-brand text-xs font-semibold rounded-full mb-3">FAMILY DENTISTRY</span>
            <h2 className="text-2xl md:text-3xl font-bold text-charcoal">Complete Family Dental Care</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {generalServices.map((s) => (
              <ServiceCard key={s.title} icon={s.icon} title={s.title} accent="teal" />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/services" className="text-teal-brand font-semibold text-sm hover:underline">View all dental services &rarr;</Link>
          </div>
        </div>
      </section>

      {/* About Dr. Ahmad */}
      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block px-3 py-1 bg-teal-brand/10 text-teal-brand text-xs font-semibold rounded-full mb-3">MEET YOUR DENTIST</span>
            <h2 className="text-2xl md:text-3xl font-bold text-charcoal mb-6">Dr. Anwar Ahmad, DDS</h2>
            <div className="w-32 h-32 bg-gradient-to-br from-teal-brand to-teal-brand-dark rounded-full mx-auto mb-8 flex items-center justify-center">
              <span className="text-white text-4xl font-bold">AA</span>
            </div>
            <div className="space-y-4 text-gray-medium leading-relaxed text-base">
              <p>
                Dr. Ahmad believes every patient deserves honest, compassionate dental care - without the pressure of unnecessary procedures. He'll always tell you what you truly need, nothing more.
              </p>
              <p>
                Whether you're dealing with a painful emergency or overcoming years of dental anxiety, Dr. Ahmad and his team will take the time to make sure you feel comfortable and cared for. Many patients describe his practice as feeling like visiting family.
              </p>
              <p>
                Available 7 days a week, Dr. Ahmad is committed to being there when the Warrenton community needs him most - because dental pain doesn't wait for Monday morning.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-16 md:py-20 bg-gray-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-charcoal mb-2">What Our Patients Say</h2>
            <div className="flex items-center justify-center gap-2 mt-3">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <span className="text-sm font-semibold text-charcoal">5.0 on Google</span>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {reviews.map((r) => (
              <ReviewCard key={r.author} quote={r.quote} author={r.author} />
            ))}
          </div>
        </div>
      </section>

      {/* Insurance */}
      <section id="insurance" className="py-16 md:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-charcoal mb-4">We Accept Your Insurance</h2>
          <p className="text-gray-medium mb-8 max-w-xl mx-auto">
            We believe quality dental care should be accessible to everyone in our community.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            {['Medicaid', 'DentaQuest'].map((plan) => (
              <div key={plan} className="px-6 py-4 bg-gray-light rounded-xl border border-gray-200 font-semibold text-charcoal text-sm">
                {plan}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <BookingForm />
    </>
  )
}
