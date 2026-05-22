import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Phone, Clock, Shield, FileText, Users, ArrowRight } from 'lucide-react'

const benefits = [
  { icon: Clock, title: 'After-Hours Emergency Coverage', desc: 'Your patients have a trusted place to go for emergencies evenings, weekends, and holidays. We are open 7 days a week, 9AM to 9PM.' },
  { icon: Users, title: 'Patient Referral Support', desc: 'We make the referral process simple. Call us directly or have your patient call, and we will get them seen promptly.' },
  { icon: FileText, title: 'Digital Radiograph Transfer', desc: 'We accept and send digital X-rays electronically, making it easy to coordinate care between offices.' },
  { icon: Shield, title: 'Insurance Claims Processing', desc: 'We handle Medicaid, DentaQuest, and self-pay patients. Your patients will not face billing surprises.' },
  { icon: ArrowRight, title: 'Follow-Up Scheduling', desc: 'After emergency treatment, we can coordinate follow-up care back at your office or continue treatment here - whatever works best for the patient.' },
]

export default function ForProviders() {
  return (
    <>
      <Helmet>
        <title>For Dental Providers | Refer Patients | Urgent Dental Care Warrenton VA</title>
        <meta name="description" content="Dental providers: partner with Urgent Dental Care in Warrenton VA for after-hours emergency coverage. Open 7 days, 9AM-9PM. Easy referral process." />
      </Helmet>

      <div className="bg-gradient-to-br from-charcoal to-gray-800 text-white py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4">For Dental Providers</h1>
          <p className="text-lg text-gray-300">Partner with us for after-hours emergency coverage for your patients.</p>
        </div>
      </div>

      <section className="py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4 text-gray-medium leading-relaxed mb-12">
            <p>When your office is closed and your patient calls with a dental emergency, they need somewhere to go. Urgent Dental Care in Warrenton provides reliable after-hours emergency coverage so your patients get the care they need - and you get peace of mind.</p>
            <p>Dr. Anwar Ahmad and his team see emergency patients 7 days a week, 9AM to 9PM, including weekends and most holidays. We treat the immediate problem, provide clear documentation, and coordinate follow-up care back to your office.</p>
          </div>

          <h2 className="text-2xl font-bold text-charcoal mb-8">How We Support Your Practice</h2>
          <div className="space-y-4 mb-12">
            {benefits.map((b) => (
              <div key={b.title} className="flex gap-4 p-5 bg-gray-light rounded-xl">
                <div className="w-10 h-10 bg-teal-brand/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <b.icon className="w-5 h-5 text-teal-brand" />
                </div>
                <div>
                  <h3 className="font-bold text-charcoal mb-1">{b.title}</h3>
                  <p className="text-sm text-gray-medium leading-relaxed">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-teal-brand rounded-2xl p-8 text-white text-center">
            <h2 className="text-xl font-bold mb-2">Set Up a Referral Partnership</h2>
            <p className="text-white/80 mb-6 text-sm">Call us to discuss how we can support your practice and your patients.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="tel:5403160994" className="inline-flex items-center justify-center gap-2 bg-white text-teal-brand font-bold px-6 py-3 rounded-lg text-sm">
                <Phone className="w-4 h-4" /> (540) 316-0994
              </a>
              <Link to="/contact" className="inline-flex items-center justify-center border-2 border-white text-white font-bold px-6 py-3 rounded-lg text-sm">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
