"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import type { SavedBook } from "@/lib/savedBooks";

type Book = SavedBook;

export default function SearchPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchBooks() {
      try {
        const response = await fetch(
          "https://us-central1-summaristt.cloudfunctions.net/getBooks?status=recommended",
        );

        if (!response.ok) {
          throw new Error("Unable to load books.");
        }

        const data: Book[] = await response.json();
        setBooks(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong.");
      } finally {
        setLoading(false);
      }
    }

    fetchBooks();
  }, []);

  const filteredBooks = books.filter((book) => {
    const searchText =
      `${book.title} ${book.author} ${book.subTitle}`.toLowerCase();

    return searchText.includes(searchQuery.toLowerCase());
  });

  return (
    <>
      <Sidebar />

      <main className="for-you for-you--with-sidebar">
        <header className="for-you__topbar">
          <h1>Search</h1>
        </header>

        <div className="for-you__content">
          <section className="for-you__book-section">
            <h2>Find your next great read</h2>
            <p>Search books by title, author, or description.</p>

            <div className="for-you__search">
              <span aria-hidden="true">⌕</span>
              <input
                type="search"
                placeholder="Search for books"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                aria-label="Search for books"
              />
            </div>

            {loading ? (
              <p className="for-you__message">Loading books...</p>
            ) : error ? (
              <p className="for-you__message">{error}</p>
            ) : filteredBooks.length === 0 ? (
              <p className="for-you__message">
                No books found. Try a different search.
              </p>
            ) : (
              <div className="book-grid">
                {filteredBooks.map((book) => (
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

                    <div className="book-card__details">
                      <span>★ {book.averageRating}</span>
                      <span>{book.keyIdeas} key ideas</span>
                      <span>{book.type}</span>
                    </div>

                    <span className="book-card__subscription">
                      {book.subscriptionRequired ? "Premium" : "Free"}
                    </span>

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
