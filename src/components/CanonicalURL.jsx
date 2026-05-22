import { Helmet } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'

export default function CanonicalURL() {
  const { pathname } = useLocation()
  const baseUrl = 'https://urgentdentalcare.us'
  const canonical = `${baseUrl}${pathname === '/' ? '' : pathname}`

  return (
    <Helmet>
      <link rel="canonical" href={canonical} />
      <meta property="og:url" content={canonical} />
    </Helmet>
  )
}
