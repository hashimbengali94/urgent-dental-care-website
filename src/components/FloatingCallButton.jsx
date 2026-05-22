import { Phone } from 'lucide-react'

export default function FloatingCallButton() {
  return (
    <a
      href="tel:5403160994"
      className="md:hidden fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-red-brand text-white rounded-full shadow-lg hover:bg-red-brand-dark transition-colors"
      aria-label="Call Now"
    >
      <Phone className="w-6 h-6" />
    </a>
  )
}
