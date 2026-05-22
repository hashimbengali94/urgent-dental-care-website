import { Helmet } from 'react-helmet-async'

export default function PrivacyPolicy() {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | Urgent Dental Care Warrenton VA</title>
        <meta name="description" content="Privacy policy for Urgent Dental Care in Warrenton VA. How we collect, use, and protect your personal information." />
      </Helmet>

      <div className="bg-gradient-to-br from-charcoal to-gray-800 text-white py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold mb-4">Privacy Policy</h1>
          <p className="text-gray-300">Last updated: January 1, 2025</p>
        </div>
      </div>

      <section className="py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 prose-sm">
          <div className="space-y-8 text-gray-medium leading-relaxed text-sm">
            <div>
              <h2 className="text-lg font-bold text-charcoal mb-3">Information We Collect</h2>
              <p>When you visit our website or contact our office, we may collect personal information including your name, phone number, email address, and information about the dental services you are interested in. This information is collected when you fill out our appointment request form, call our office, or email us.</p>
            </div>
            <div>
              <h2 className="text-lg font-bold text-charcoal mb-3">How We Use Your Information</h2>
              <p>We use the information we collect to schedule and confirm dental appointments, respond to your inquiries, provide dental care and treatment, send appointment reminders, and improve our website and services. We do not sell, rent, or share your personal information with third parties for marketing purposes.</p>
            </div>
            <div>
              <h2 className="text-lg font-bold text-charcoal mb-3">HIPAA Compliance</h2>
              <p>As a dental practice, we comply with the Health Insurance Portability and Accountability Act (HIPAA). Your protected health information (PHI) is handled in accordance with federal regulations. We maintain physical, electronic, and procedural safeguards to protect your health information.</p>
            </div>
            <div>
              <h2 className="text-lg font-bold text-charcoal mb-3">Website Analytics</h2>
              <p>Our website may use analytics tools to understand how visitors use our site. These tools may collect information such as your browser type, pages visited, and time spent on the site. This information is used in aggregate to improve our website and is not used to personally identify you.</p>
            </div>
            <div>
              <h2 className="text-lg font-bold text-charcoal mb-3">Cookies</h2>
              <p>Our website may use cookies to improve your browsing experience. You can set your browser to refuse cookies, though some features of our website may not function properly without them.</p>
            </div>
            <div>
              <h2 className="text-lg font-bold text-charcoal mb-3">Third-Party Services</h2>
              <p>Our website may contain links to third-party websites or embed third-party services such as Google Maps. These services have their own privacy policies, and we are not responsible for their practices.</p>
            </div>
            <div>
              <h2 className="text-lg font-bold text-charcoal mb-3">Data Security</h2>
              <p>We implement reasonable security measures to protect your personal information from unauthorized access, use, or disclosure. However, no method of electronic transmission or storage is 100% secure.</p>
            </div>
            <div>
              <h2 className="text-lg font-bold text-charcoal mb-3">Contact Us</h2>
              <p>If you have questions about this privacy policy or how we handle your information, please contact us:</p>
              <p className="mt-2 font-semibold text-charcoal">
                Urgent Dental Care<br />
                294 W Lee Hwy, Suite #201<br />
                Warrenton, VA 20186<br />
                Phone: (540) 316-0994<br />
                Email: urgentdentalcareus@gmail.com
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
