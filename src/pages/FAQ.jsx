import { Helmet } from 'react-helmet-async'
import { useState } from 'react'
import { ChevronDown, ChevronUp, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'

const faqs = [
  { category: 'Appointments & Hours', items: [
    { q: 'What are your hours?', a: 'We are open Monday through Sunday, 9AM to 9PM. That includes weekends and most holidays.' },
    { q: 'Do I need an appointment?', a: 'We recommend scheduling an appointment so we can minimize your wait time, but walk-ins are always welcome - especially for dental emergencies.' },
    { q: 'Can I get a same-day appointment?', a: 'Yes. We offer same-day appointments 7 days a week. Call us at (540) 316-0994 and we will fit you in as soon as possible.' },
    { q: 'Do you see patients on weekends?', a: 'Yes. We are open Saturday and Sunday from 9AM to 9PM, just like every other day of the week.' },
  ]},
  { category: 'Insurance & Payment', items: [
    { q: 'What insurance do you accept?', a: 'We accept Medicaid and DentaQuest. We also accept cash, credit cards, and offer flexible payment plans for patients without insurance.' },
    { q: 'What if I do not have insurance?', a: 'No insurance? No problem. We offer affordable self-pay rates and payment plans to make dental care accessible to everyone. We will always discuss costs upfront before beginning treatment.' },
    { q: 'Do you accept Medicaid for adults?', a: 'Yes, we accept Medicaid for both adults and children for most dental services including cleanings, fillings, extractions, and emergency care.' },
  ]},
  { category: 'Emergency Care', items: [
    { q: 'What counts as a dental emergency?', a: 'Severe tooth pain, knocked-out teeth, broken teeth, dental abscesses, swollen jaw, uncontrolled bleeding, and facial swelling are all dental emergencies. If you are in pain or unsure, call us - we would rather see you and determine it is minor than have you wait with a serious problem.' },
    { q: 'Do you charge extra for emergency visits?', a: 'No. We do not charge extra fees for emergency or same-day appointments. Your visit is billed the same as a regular appointment.' },
    { q: 'What should I do if I knock out a tooth?', a: 'Pick up the tooth by the crown (not the root), rinse it gently, and try to place it back in the socket. If you cannot, keep it in milk. Get to our office within 30 minutes for the best chance of saving the tooth.' },
  ]},
  { category: 'Services & Treatment', items: [
    { q: 'What services do you offer?', a: 'We offer a full range of dental services including teeth cleaning, fillings, crowns, bridges, dentures, root canals, tooth extractions, dental exams, X-rays, teeth whitening, and emergency dental care.' },
    { q: 'Do you treat children?', a: 'Yes, we welcome patients of all ages. Dr. Ahmad is experienced in treating children and is known for his gentle, patient approach.' },
    { q: 'Will you pressure me into unnecessary treatments?', a: 'Absolutely not. Dr. Ahmad is known for his honest approach. He will explain your options clearly and only recommend treatments that you truly need. Many of our patients chose us specifically because we do not upsell.' },
  ]},
  { category: 'Location & Access', items: [
    { q: 'Where are you located?', a: 'We are located at 294 W Lee Highway, Suite 201, Warrenton, VA 20186. We are right on Route 29 (Lee Highway), easy to find.' },
    { q: 'Do you serve patients from outside Warrenton?', a: 'Yes. We regularly see patients from Gainesville, Bristow, Manassas, Haymarket, Culpeper, and other surrounding communities. Our extended hours make us a convenient choice for patients throughout the region.' },
    { q: 'Is there parking available?', a: 'Yes, free parking is available right at our building.' },
  ]},
]

const allFaqsFlat = faqs.flatMap(cat => cat.items)
const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: allFaqsFlat.map(f => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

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

export default function FAQ() {
  return (
    <>
      <Helmet>
        <title>Frequently Asked Questions | Urgent Dental Care Warrenton VA</title>
        <meta name="description" content="Common questions about our dental practice in Warrenton VA. Hours, insurance, emergency care, services, and more. Open 7 days, 9AM-9PM." />
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <div className="bg-gradient-to-br from-charcoal to-gray-800 text-white py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4">Frequently Asked Questions</h1>
          <p className="text-lg text-gray-300">Everything you need to know about our dental practice.</p>
        </div>
      </div>

      <section className="py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {faqs.map((cat) => (
            <div key={cat.category} className="mb-10">
              <h2 className="text-lg font-bold text-charcoal mb-4">{cat.category}</h2>
              <div className="space-y-3">
                {cat.items.map((faq, i) => (
                  <FAQItem key={i} q={faq.q} a={faq.a} />
                ))}
              </div>
            </div>
          ))}

          <div className="mt-12 bg-teal-brand rounded-2xl p-8 text-white text-center">
            <h2 className="text-xl font-bold mb-2">Still Have Questions?</h2>
            <p className="text-white/80 mb-6 text-sm">We are happy to help. Call or visit us any day of the week.</p>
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
