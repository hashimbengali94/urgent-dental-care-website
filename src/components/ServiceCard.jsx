export default function ServiceCard({ icon: Icon, title, description, accent = 'teal' }) {
  const borderColor = accent === 'red' ? 'border-red-brand/20 hover:border-red-brand/50' : 'border-teal-brand/20 hover:border-teal-brand/50'
  const iconColor = accent === 'red' ? 'text-red-brand bg-red-brand/10' : 'text-teal-brand bg-teal-brand/10'

  return (
    <div className={`p-5 rounded-xl border ${borderColor} transition-colors group`}>
      <div className={`w-10 h-10 rounded-lg ${iconColor} flex items-center justify-center mb-3`}>
        <Icon className="w-5 h-5" />
      </div>
      <h3 className="font-semibold text-charcoal text-sm mb-1">{title}</h3>
      {description && <p className="text-gray-medium text-xs leading-relaxed">{description}</p>}
    </div>
  )
}
