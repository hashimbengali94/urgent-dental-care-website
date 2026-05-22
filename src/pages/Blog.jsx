import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { Clock, ArrowRight } from 'lucide-react'
import { posts } from '../data/posts'

export default function Blog() {
  return (
    <>
      <Helmet>
        <title>Dental Health Blog | Tips & Advice | Urgent Dental Care Warrenton VA</title>
        <meta name="description" content="Dental health tips, emergency care advice, and oral hygiene guides from Dr. Ahmad at Urgent Dental Care in Warrenton VA." />
      </Helmet>

      <div className="bg-gradient-to-br from-charcoal to-gray-800 text-white py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4">Dental Health Blog</h1>
          <p className="text-lg text-gray-300">Tips, advice, and answers from Dr. Ahmad and his team.</p>
        </div>
      </div>

      <section className="py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {posts.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="block bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow p-6 md:p-8 group"
              >
                <div className="flex items-center gap-3 text-xs text-gray-medium mb-3">
                  <span className="px-2 py-1 bg-teal-brand/10 text-teal-brand font-semibold rounded">{post.category}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {post.readTime}</span>
                  <span>{post.date}</span>
                </div>
                <h2 className="text-xl font-bold text-charcoal mb-3 group-hover:text-teal-brand transition-colors">{post.title}</h2>
                <p className="text-sm text-gray-medium leading-relaxed mb-4">{post.excerpt}</p>
                <span className="inline-flex items-center gap-1 text-teal-brand font-semibold text-sm">
                  Read More <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
