 'use client';

import React, { useState, useMemo } from 'react';
import { Book } from '../types';
import BookCard from './BookCard';

interface BookGridProps {
  // Books are fetched on the server (page.tsx) and passed down.
  books: Book[];
}

// Client component that receives the server-fetched books as a prop.
function BookGrid({ books: initialBooks }: BookGridProps) {
  // Local state for client-side filtering/searching
  const [books] = useState<Book[]>(initialBooks ?? []);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('All');

  const featuredBooks = useMemo(() => books.filter(book => book.featured), [books]);

  const genres = useMemo(() => {
    const allGenres = books.flatMap(book => book.genre || []);
    return ['All', ...Array.from(new Set(allGenres))];
  }, [books]);

  const filteredBooks = useMemo(() => {
    return books.filter(book => {
      const matchesSearch =
        (book.title || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
        (book.author || '').toLowerCase().includes(searchQuery.toLowerCase());

      const matchesGenre = selectedGenre === 'All' || (book.genre || []).includes(selectedGenre);

      return matchesSearch && matchesGenre;
    });
  }, [books, searchQuery, selectedGenre]);

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Featured Books Section */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Featured Books</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {featuredBooks.map(book => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>

      {/* Search and Filter Controls */}
      <section className="mb-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="w-full md:w-1/2">
          <input
            type="text"
            placeholder="Search by title or author..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 transition duration-150 ease-in-out"
          />
        </div>
        <div className="w-full md:w-1/4">
          <select
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white shadow-sm transition duration-150 ease-in-out"
          >
            {genres.map(genre => (
              <option key={genre} value={genre}>{genre}</option>
            ))}
          </select>
        </div>
      </section>

      {/* All Books Grid */}
      <section>
        <h2 className="text-3xl font-bold text-gray-800 mb-6">All Books</h2>
        {filteredBooks.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredBooks.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-500 text-lg py-12">No books found matching your criteria.</p>
        )}
      </section>
    </div>
  );
}

export default BookGrid;
