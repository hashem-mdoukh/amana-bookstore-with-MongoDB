"use client";

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Book, Review, CartItem } from '@/app/types';

interface Props {
  book: Book;
  reviews?: Review[];
}

export default function BookDetailClient({ book, reviews = [] }: Props) {
  const router = useRouter();
  const [quantity, setQuantity] = useState<number>(1);

  const handleAddToCart = () => {
    if (!book) return;

    const cartItem = {
      id: `${book.id}-${Date.now()}`,
      bookId: book.id,
      quantity,
      addedAt: new Date().toISOString(),
    };

  const stored = localStorage.getItem('cart');
  const cart: CartItem[] = stored ? JSON.parse(stored) : [];

  const idx = cart.findIndex((c: CartItem) => c.bookId === book.id);
    if (idx > -1) {
      cart[idx].quantity += quantity;
    } else {
      cart.push(cartItem as CartItem);
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    window.dispatchEvent(new CustomEvent('cartUpdated'));
    router.push('/cart');
  };

  return (
    <div className="flex flex-col justify-center">
      <h1 className="text-4xl font-extrabold text-gray-800 mb-2">{book.title}</h1>
      <p className="text-xl text-gray-600 mb-4">by {book.author}</p>

      <div className="flex items-center mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i} className={`text-yellow-400 ${i < (book.rating ?? 0) ? 'fill-current' : 'text-gray-300'}`}>★</span>
        ))}
        <span className="text-md text-gray-500 ml-2">({book.reviewCount ?? 0} reviews)</span>
      </div>

      <p className="text-gray-700 mb-6 leading-relaxed">{book.description}</p>

      <div className="mb-4">
        {(book.genre || []).map((g) => (
          <span key={g} className="inline-block bg-gray-200 rounded-full px-3 py-1 text-sm font-semibold text-gray-700 mr-2 mb-2">
            {g}
          </span>
        ))}
      </div>

      <div className="text-3xl font-bold text-blue-600 mb-6">${(book.price ?? 0).toFixed(2)}</div>

      <div className="flex items-center space-x-4 mb-6">
        <label htmlFor="quantity" className="font-semibold">Quantity:</label>
        <input
          type="number"
          id="quantity"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value, 10) || 1))}
          className="w-20 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <button
        onClick={handleAddToCart}
        className="w-full bg-blue-500 text-white py-3 rounded-md hover:bg-blue-600 transition-colors duration-300 text-lg font-semibold"
      >
        Add to Cart
      </button>
    </div>
  );
}
