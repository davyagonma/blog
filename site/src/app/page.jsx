import Link from 'next/link'
import { Header } from '@/components/Header'
import { PostCard } from '@/components/PostCard'
import { fetchPosts } from '@/lib/api'

export default async function HomePage({ searchParams }) {
  const page = parseInt(searchParams.page) || 1
  const search = searchParams.search || ''
  
  let result
  try {
    result = await fetchPosts({ page, search })
  } catch (error) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="container-custom py-8">
          <div className="text-center py-12">
            <p className="text-red-500 text-lg">{error.message}</p>
          </div>
        </main>
      </div>
    )
  }

  const { posts, pagination } = result
  const { total, pages } = pagination

  console.log('Posts data:', posts)

  return (
    <div className="min-h-screen">
      <Header />
      
      <main className="container-custom py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Derniers Articles
          </h1>
          <p className="text-gray-600">
            Découvrez nos articles récents
          </p>
        </div>
        {/* console.log('posts: ', `{posts.length}`)
        console.log('pagination: ', pages)
        console.log('total: ', total)
        console.log('page: ', page)
        console.log('search: ', search)
        console.log('result: ', result) */}
        {/* posts: {posts.length}
        pagination: {pages}
        total: {total}
        page: {page}
        search: {search}
        result: {result} */}
        {/* result.data: {result.data}
        result.data.posts: {result.data.posts}
        result.data.pagination: {result.data.pagination} */}

        {posts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              {search ? 'Aucun article trouvé pour cette recherche.' : 'Aucun article pour le moment.'}
            </p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {posts.map((post) => (
                <PostCard key={post._id} post={post} />
              ))}
            </div>

            {pages > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                {page > 1 && (
                  <Link
                    href={`/?page=${page - 1}${search ? `&search=${search}` : ''}`}
                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition"
                  >
                    Précédent
                  </Link>
                )}
                
                {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                  <Link
                    key={p}
                    href={`/?page=${p}${search ? `&search=${search}` : ''}`}
                    className={`px-4 py-2 rounded transition ${
                      p === page
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {p}
                  </Link>
                ))}
                
                {page < pages && (
                  <Link
                    href={`/?page=${page + 1}${search ? `&search=${search}` : ''}`}
                    className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition"
                  >
                    Suivant
                  </Link>
                )}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  )
}



