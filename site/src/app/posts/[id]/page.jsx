import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Header } from '@/components/Header'
import { CommentsSection } from '@/components/CommentsSection'
import { fetchPost } from '@/lib/api'
import { formatDate } from '@/lib/utils'

export default async function PostPage({ params }) {
  const post = await fetchPost(params.id)

  if (!post) {
    notFound()
  }

  return (
    <div className="min-h-screen">
      <Header />
      
      <article className="container-custom py-8">
        <Link 
          href="/"
          className="text-primary-600 hover:text-primary-700 mb-4 inline-block"
        >
          ← Retour aux articles
        </Link>

        <div className="max-w-4xl mx-auto">
          <header className="mb-6">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
              <span>Par {post.author?.username || 'Inconnu'}</span>
              <span>•</span>
              <span>{formatDate(post.createdAt)}</span>
            </div>
            
            {post.tags && post.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </header>

          <div className="prose max-w-none mb-12">
            <p className="whitespace-pre-wrap text-gray-700 leading-relaxed">
              {post.content}
            </p>
          </div>

          <CommentsSection postId={params.id} />
        </div>
      </article>
    </div>
  )
}




