import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { Clock, ArrowLeft, Phone, Calendar } from 'lucide-react'
import { posts } from '../data/posts'

export default function BlogPost() {
  const { slug } = useParams()
  const post = posts.find(p => p.slug === slug)

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-charcoal mb-4">Post Not Found</h1>
          <Link to="/blog" className="text-teal-brand hover:underline">View all posts</Link>
        </div>
      </div>
    )
  }

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    author: { '@type': 'Person', name: 'Dr. Anwar Ahmad, DDS' },
    publisher: { '@type': 'Organization', name: 'Urgent Dental Care' },
    datePublished: post.date,
    description: post.excerpt,
  }

  return (
    <>
      <Helmet>
        <title>{post.metaTitle}</title>
        <meta name="description" content={post.metaDescription} />
        <meta property="og:title" content={post.metaTitle} />
        <meta property="og:description" content={post.metaDescription} />
        <meta property="og:type" content="article" />
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
      </Helmet>

      <article>
        <div className="bg-gradient-to-br from-charcoal to-gray-800 text-white py-16 md:py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link to="/blog" className="inline-flex items-center gap-1 text-gray-400 hover:text-white text-sm mb-6 transition-colors">
              <ArrowLeft className="w-4 h-4" /> All Posts
            </Link>
            <div className="flex items-center gap-3 text-xs text-gray-400 mb-4">
              <span className="px-2 py-1 bg-teal-brand/20 text-teal-brand font-semibold rounded">{post.category}</span>
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime}</span>
              <span>{post.date}</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">{post.title}</h1>
            <p className="mt-4 text-gray-300 flex items-center gap-2 text-sm">
              By Dr. Anwar Ahmad, DDS
            </p>
          </div>
        </div>

        <div className="py-16 md:py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-gray-medium leading-relaxed text-base mb-8 font-medium">{post.excerpt}</p>

            {post.sections.map((section, i) => (
              <div key={i} className="mb-8">
                <h2 className="text-xl font-bold text-charcoal mb-3">{i + 1}. {section.heading}</h2>
                <p className="text-gray-medium leading-relaxed">{section.content}</p>
              </div>
            ))}

            {post.conclusion && (
              <div className="mt-12 p-6 bg-teal-brand/5 border border-teal-brand/20 rounded-2xl">
                <h2 className="text-lg font-bold text-charcoal mb-3">The Bottom Line</h2>
                <p className="text-gray-medium leading-relaxed text-sm">{post.conclusion}</p>
              </div>
            )}

            {/* CTA */}
            <div className="mt-12 bg-teal-brand rounded-2xl p-8 text-white text-center">
              <h2 className="text-xl font-bold mb-2">Need Dental Care?</h2>
              <p className="text-white/80 mb-6 text-sm">Open 7 days a week, 9AM to 9PM. Same-day appointments available.</p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a href="tel:5403160994" className="inline-flex items-center justify-center gap-2 bg-white text-teal-brand font-bold px-6 py-3 rounded-lg text-sm">
                  <Phone className="w-4 h-4" /> (540) 316-0994
                </a>
                <Link to="/contact" className="inline-flex items-center justify-center gap-2 border-2 border-white text-white font-bold px-6 py-3 rounded-lg text-sm">
                  <Calendar className="w-4 h-4" /> Book Appointment
                </Link>
              </div>
            </div>

            {/* Other posts */}
            <div className="mt-16">
              <h2 className="text-xl font-bold text-charcoal mb-6">More Articles</h2>
              <div className="space-y-4">
                {posts.filter(p => p.slug !== slug).map(p => (
                  <Link key={p.slug} to={`/blog/${p.slug}`} className="block p-4 rounded-xl border border-gray-200 hover:border-teal-brand/40 transition-colors">
                    <h3 className="font-semibold text-charcoal text-sm">{p.title}</h3>
                    <p className="text-xs text-gray-medium mt-1">{p.category} &middot; {p.readTime}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </article>
    </>
  )
}
