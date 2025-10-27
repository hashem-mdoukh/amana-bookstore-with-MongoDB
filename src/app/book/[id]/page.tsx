import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getBookById } from '@/app/lib/services/books';
import { reviews } from '@/app/data/reviews';
import BookDetailClient from './BookDetailClient';
import { Review } from '@/app/types';

export default async function BookDetailPage({ params }: { params: { id: string } }) {
  const { id } = params;

  // Fetch book from the database
  const book = await getBookById(id);

  if (!book) {
    notFound();
  }

  const bookReviews: Review[] = reviews.filter((r) => r.bookId === id) ?? [];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Book Image */}
        <div className="relative h-96 md:h-[600px] w-full shadow-lg rounded-lg overflow-hidden bg-gray-200 flex items-center justify-center">
          <div className="text-8xl text-gray-400">📚</div>
        </div>

        {/* Book Details (client handles interactive parts) */}
        <div>
          <BookDetailClient book={book} reviews={bookReviews} />
        </div>
      </div>

      <div className="mt-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Customer Reviews</h2>
        {bookReviews.length > 0 ? (
          <div className="space-y-6">
            {bookReviews.map((review) => (
              <div key={review.id} className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i} className={`text-yellow-400 ${i < review.rating ? 'fill-current' : 'text-gray-300'}`}>★</span>
                      ))}
                    </div>
                    <span className="text-sm text-gray-500">•</span>
                    <span className="text-sm text-gray-600">{new Date(review.timestamp).toLocaleDateString()}</span>
                    {review.verified && (
                      <>
                        <span className="text-sm text-gray-500">•</span>
                        <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">Verified Purchase</span>
                      </>
                    )}
                  </div>
                </div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">{review.title}</h3>
                <p className="text-gray-700 mb-3 leading-relaxed">{review.comment}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-600">by {review.author}</span>
                  <div className="flex items-center space-x-2 text-xs text-gray-500">
                    <button className="hover:text-blue-500">Helpful</button>
                    <span>•</span>
                    <button className="hover:text-blue-500">Report</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 bg-gray-50 rounded-lg">
            <p className="text-gray-600">No reviews yet. Be the first to review this book!</p>
          </div>
        )}
      </div>

      <div className="mt-8">
        <Link href="/" className="text-blue-500 hover:underline">&larr; Back to Home</Link>
      </div>
    </div>
  );
}

