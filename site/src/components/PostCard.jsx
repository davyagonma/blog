import Link from 'next/link'
import { formatDate } from '@/lib/utils'

export function PostCard({ post }) {
  const excerpt = post.content?.substring(0, 150) + '...' || ''

  return (
    <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
      <div className="p-6">
        <div className="mb-3">
          {post.tags && post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-2">
              {post.tags.slice(0, 3).map((tag, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-xs"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        <Link href={`/posts/${post._id}`}>
          <h2 className="text-xl font-bold text-gray-900 mb-2 hover:text-primary-600 transition">
            {post.title}
          </h2>
        </Link>

        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {excerpt}
        </p>

        <div className="flex items-center justify-between text-sm text-gray-500">
          <span>{post.author?.username || 'Inconnu'}</span>
          <span>{formatDate(post.createdAt)}</span>
        </div>
      </div>
    </article>
  )
}




