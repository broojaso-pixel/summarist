"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import {
  getSavedBooks,
  removeSavedBook,
  type SavedBook,
} from "@/lib/savedBooks";

function BookDetailsContent() {
  const [books, setBooks] = useState<SavedBook[]>([]);

  useEffect(() => {
    setBooks(getSavedBooks());
  }, []);

  function handleRemoveBook(id: string) {
    removeSavedBook(id);
    setBooks((previous) => previous.filter((book) => book.id !== id));
  }

  return (
    <>
      <Sidebar />

      <main className="for-you for-you--with-sidebar">
        <h1>My Library</h1>
        <p>Your personal collection of books.</p>

        {books.length === 0 ? (
          <section className="library-empty">
            <div className="library-empty__icon">📚</div>

            <h2>Your library is waiting!</h2>

            <p>
              Books you save will appear here. Start exploring and build your
              personal collection.
            </p>
          </section>
        ) : (
          <section className="book-grid">
            {books.map((book) => (
              <article className="book-card" key={book.id}>
                <Link href={`/book/${book.id}`}>
                  <img
                    src={book.imageLink}
                    alt={book.title}
                    className="book-card__image"
                  />
                </Link>

                <h2>
                  <Link href={`/book/${book.id}`}>{book.title}</Link>
                </h2>

                <p>{book.author}</p>
                <p>{book.subTitle}</p>
                <p>⭐ {book.averageRating}</p>
                <p>{book.keyIdeas} key ideas</p>
                <p>{book.type}</p>

                <span>{book.subscriptionRequired ? "Premium" : "Free"}</span>

                <button
                  type="button"
                  className="book-card__save"
                  onClick={() => handleRemoveBook(book.id)}
                >
                  Remove from Library
                </button>
              </article>
            ))}
          </section>
        )}
      </main>
    </>
  );
}

export default function BookDetailsPage() {
  return (
    <Suspense fallback={<p>Loading book details...</p>}>
      <BookDetailsContent />
    </Suspense>
  );
}