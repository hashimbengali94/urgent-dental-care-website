import { Star } from 'lucide-react'

export default function ReviewCard({ quote, author }) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 flex flex-col">
      <div className="flex gap-0.5 mb-3">
        {[...Array(5)].map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
        ))}
      </div>
      <p className="text-sm text-charcoal leading-relaxed flex-1 italic">"{quote}"</p>
      <p className="mt-3 text-xs font-semibold text-gray-medium">- {author}</p>
    </div>
  )
}
