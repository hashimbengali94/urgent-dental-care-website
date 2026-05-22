import { Helmet } from 'react-helmet-async'
import { Phone, MapPin, Clock, Mail, ExternalLink, AlertCircle } from 'lucide-react'
import BookingForm from '../components/BookingForm'

export default function Contact() {
  return (
    <>
      <Helmet>
        <title>Book a Dental Appointment | Warrenton VA | (540) 316-0994</title>
        <meta name="description" content="Book a dental appointment in Warrenton VA. Emergency dentist open 7 days, 9AM-9PM. Call (540) 316-0994 or fill out our online form. Walk-ins welcome for emergencies." />
      </Helmet>

      <div className="bg-gradient-to-br from-charcoal to-gray-800 text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4">Contact Us</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Ready to schedule? Fill out the form below or call us directly.
          </p>
        </div>
      </div>

      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <h2 className="text-2xl font-bold text-charcoal mb-6">Request an Appointment</h2>
              <BookingForm compact />
            </div>

            <div className="space-y-6">
              <div className="bg-red-brand/5 border border-red-brand/20 rounded-xl p-5 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-brand flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-charcoal text-sm">Walk-ins welcome for emergencies</p>
                  <p className="text-xs text-gray-medium mt-1">No appointment needed for dental emergencies. Just come in and we'll see you right away.</p>
                </div>
              </div>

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
                <a
                  href="https://www.instagram.com/urgentdentalcareus"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-sm text-charcoal hover:text-teal-brand transition-colors"
                >
                  <ExternalLink className="w-5 h-5 text-teal-brand flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">@urgentdentalcareus</p>
                  </div>
                </a>
              </div>

              <div className="rounded-2xl overflow-hidden shadow-sm border border-gray-100 h-72 md:h-96">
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
          </div>
        </div>
      </section>
    </>
  )
}
