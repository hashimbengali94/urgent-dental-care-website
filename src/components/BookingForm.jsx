import { useState } from 'react'
import { Phone, MapPin, Clock, Mail } from 'lucide-react'

const serviceOptions = [
  'Dental Emergency',
  'Teeth Cleaning',
  'General Checkup',
  'Cosmetic Services',
  'Not Sure / Other',
]

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

function getClientSubmissions() {
  try {
    const data = JSON.parse(localStorage.getItem('appt_submissions') || '{}')
    const today = new Date().toDateString()
    if (data.date !== today) return { date: today, count: 0 }
    return data
  } catch {
    return { date: new Date().toDateString(), count: 0 }
  }
}

function incrementClientSubmissions() {
  const data = getClientSubmissions()
  data.count += 1
  localStorage.setItem('appt_submissions', JSON.stringify(data))
}

export default function BookingForm({ compact = false }) {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    // Client-side rate limit check
    const subs = getClientSubmissions()
    if (subs.count >= 4) {
      setError('You have already submitted multiple requests today. Please call us at (540) 316-0994.')
      return
    }

    const formData = new FormData(e.target)
    const body = {
      name: formData.get('name'),
      phone: formData.get('phone'),
      email: formData.get('email'),
      service: formData.get('service'),
      day: formData.get('day'),
      message: formData.get('message'),
      honeypot: formData.get('website'), // honeypot field
    }

    setLoading(true)

    try {
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'Something went wrong. Please call us at (540) 316-0994.')
        setLoading(false)
        return
      }

      incrementClientSubmissions()
      setSubmitted(true)
    } catch {
      setError('Unable to send. Please call us directly at (540) 316-0994.')
    }

    setLoading(false)
  }

  return (
    <section id="booking" className={`${compact ? '' : 'py-16 md:py-20 bg-gray-light'}`}>
      <div className={`max-w-7xl mx-auto ${compact ? '' : 'px-4 sm:px-6 lg:px-8'}`}>
        {!compact && (
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-charcoal">Request an Appointment</h2>
            <p className="mt-2 text-gray-medium">Fill out the form and we'll get back to you promptly.</p>
          </div>
        )}

        <div className={`grid ${compact ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-2'} gap-8`}>
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-teal-brand/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-teal-brand" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <h3 className="text-xl font-bold text-charcoal mb-2">Thank You!</h3>
                <p className="text-gray-medium">We've received your request and will call you shortly to confirm your appointment.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Honeypot - hidden from humans, bots fill it */}
                <div className="absolute opacity-0 -z-10" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input type="text" id="website" name="website" tabIndex={-1} autoComplete="off" />
                </div>

                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-charcoal mb-1">Full Name</label>
                  <input type="text" id="name" name="name" required className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-brand/30 focus:border-teal-brand outline-none text-sm" placeholder="Your full name" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-charcoal mb-1">Phone Number</label>
                    <input type="tel" id="phone" name="phone" required className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-brand/30 focus:border-teal-brand outline-none text-sm" placeholder="(540) 000-0000" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-charcoal mb-1">Email</label>
                    <input type="email" id="email" name="email" className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-brand/30 focus:border-teal-brand outline-none text-sm" placeholder="you@email.com" />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-charcoal mb-1">Service Needed</label>
                    <select id="service" name="service" required className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-brand/30 focus:border-teal-brand outline-none text-sm bg-white">
                      <option value="">Select a service</option>
                      {serviceOptions.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="day" className="block text-sm font-medium text-charcoal mb-1">Preferred Day</label>
                    <select id="day" name="day" className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-brand/30 focus:border-teal-brand outline-none text-sm bg-white">
                      <option value="">Select a day</option>
                      {days.map(d => <option key={d} value={d}>{d}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-charcoal mb-1">Message (optional)</label>
                  <textarea id="message" name="message" rows={3} className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-brand/30 focus:border-teal-brand outline-none text-sm resize-none" placeholder="Tell us about your concern..." />
                </div>

                {error && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-teal-brand text-white font-semibold rounded-lg hover:bg-teal-brand-dark transition-colors text-sm disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? 'Sending...' : 'Request Appointment'}
                </button>
              </form>
            )}
          </div>

          {!compact && (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 space-y-5">
                <h3 className="text-lg font-bold text-charcoal">Get in Touch</h3>
                <a href="tel:5403160994" className="flex items-start gap-3 text-sm text-charcoal hover:text-red-brand transition-colors">
                  <Phone className="w-5 h-5 text-red-brand flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">(540) 316-0994</p>
                    <p className="text-gray-medium text-xs">Call or text anytime</p>
                  </div>
                </a>
                <div className="flex items-start gap-3 text-sm">
                  <MapPin className="w-5 h-5 text-teal-brand flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-charcoal">294 W Lee Hwy, Suite #201</p>
                    <p className="text-gray-medium text-xs">Warrenton, VA 20186</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 text-sm">
                  <Clock className="w-5 h-5 text-teal-brand flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-charcoal">Mon-Sun: 9AM-9PM</p>
                    <p className="text-gray-medium text-xs">Open 7 days a week</p>
                  </div>
                </div>
                <a href="mailto:urgentdentalcareus@gmail.com" className="flex items-start gap-3 text-sm text-charcoal hover:text-teal-brand transition-colors">
                  <Mail className="w-5 h-5 text-teal-brand flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">urgentdentalcareus@gmail.com</p>
                  </div>
                </a>
              </div>

              <div className="rounded-2xl overflow-hidden shadow-sm border border-gray-100 h-64 md:h-80">
                <iframe
                  title="Urgent Dental Care location on Google Maps"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3112.5!2d-77.7953!3d38.7135!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89b66a1a3e5b5c5d%3A0x1234567890abcdef!2s294+W+Lee+Hwy+%23201%2C+Warrenton%2C+VA+20186!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
