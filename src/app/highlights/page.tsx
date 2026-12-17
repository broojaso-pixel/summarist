"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import { getSavedBooks, type SavedBook } from "@/lib/savedBooks";

export default function HighlightsPage() {
  const [savedBooks, setSavedBooks] = useState<SavedBook[]>([]);

  useEffect(() => {
    setSavedBooks(getSavedBooks());
  }, []);

  return (
    <>
      <Sidebar />

      <main className="for-you for-you--with-sidebar">
        <header className="for-you__topbar">
          <h1>Highlights</h1>
        </header>

        <div className="for-you__content">
          <section className="library-page">
            <h2>Your Highlights</h2>
            <p>Keep track of the books you love and revisit their key ideas.</p>

            {savedBooks.length === 0 ? (
              <div className="library-empty">
                <div className="library-empty__icon">✧</div>
                <h2>No highlights yet</h2>
                <p>
                  Save books to your library to keep them close and revisit
                  their key ideas.
                </p>
                <Link href="/for-you" className="for-you__read-button">
                  Explore Books
                </Link>
              </div>
            ) : (
              <div className="book-grid">
                {savedBooks.map((book) => (
                  <article className="book-card" key={book.id}>
                    <Link href={`/book/${book.id}`}>
                      <img
                        src={book.imageLink}
                        alt={book.title}
                        className="book-card__image"
                      />
                    </Link>

                    <h3>
                      <Link href={`/book/${book.id}`}>{book.title}</Link>
                    </h3>

                    <p>{book.author}</p>
                    <p>{book.subTitle}</p>

                    <Link
                      href={`/book/${book.id}`}
                      className="for-you__read-button"
                    >
                      Read Summary
                    </Link>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>
    </>
  );
}
