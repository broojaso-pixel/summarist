"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import {
  getSavedBooks,
  saveBook,
  removeSavedBook,
  type SavedBook,
} from "@/lib/savedBooks";

type Book = SavedBook;

export default function ForYouPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [savedBookIds, setSavedBookIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setSavedBookIds(getSavedBooks().map((book) => book.id));

    async function fetchBooks() {
      try {
        const response = await fetch(
          "https://us-central1-summaristt.cloudfunctions.net/getBooks?status=recommended",
        );

        if (!response.ok) {
          throw new Error("Unable to load recommended books.");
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

  function handleSaveBook(book: Book) {
    if (savedBookIds.includes(book.id)) {
      removeSavedBook(book.id);
      setSavedBookIds((previous) => previous.filter((id) => id !== book.id));
    } else {
      saveBook(book);
      setSavedBookIds((previous) => [...previous, book.id]);
    }
  }

  function renderBookCard(book: Book) {
    const isSaved = savedBookIds.includes(book.id);

    return (
      <article className="book-card" key={book.id}>
        <Link href={`/book/${book.id}`} className="book-card__image-link">
          <img
            src={book.imageLink}
            alt={book.title}
            className="book-card__image"
          />
        </Link>

        <h3>
          <Link href={`/book/${book.id}`}>{book.title}</Link>
        </h3>

        <p className="book-card__author">{book.author}</p>
        <p>{book.subTitle}</p>

        <div className="book-card__details">
          <span>★ {book.averageRating}</span>
          <span>{book.keyIdeas} key ideas</span>
          <span>{book.type}</span>
        </div>

        <span className="book-card__subscription">
          {book.subscriptionRequired ? "Premium" : "Free"}
        </span>

        <button
          type="button"
          className="book-card__save"
          onClick={() => handleSaveBook(book)}
        >
          {isSaved ? "Remove from Library" : "Save to My Library"}
        </button>
      </article>
    );
  }

  const filteredBooks = books.filter((book) => {
    const searchText =
      `${book.title} ${book.author} ${book.subTitle}`.toLowerCase();

    return searchText.includes(searchQuery.toLowerCase());
  });

  const featuredBook = filteredBooks[0];
  const recommendedBooks = filteredBooks.slice(1, 7);
  const suggestedBooks = filteredBooks.slice(7);

  return (
    <>
      <Sidebar />

      <main className="for-you for-you--with-sidebar">
        <header className="for-you__topbar">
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
        </header>

        <div className="for-you__content">
          {loading ? (
            <p className="for-you__message">Loading books...</p>
          ) : error ? (
            <p className="for-you__message">{error}</p>
          ) : filteredBooks.length === 0 ? (
            <p className="for-you__message">
              No books found. Try another search.
            </p>
          ) : (
            <>
              {featuredBook && (
                <section className="for-you__featured-section">
                  <h1>Selected just for you</h1>

                  <article className="for-you__featured">
                    <Link href={`/book/${featuredBook.id}`}>
                      <img
                        src={featuredBook.imageLink}
                        alt={featuredBook.title}
                        className="for-you__featured-image"
                      />
                    </Link>

                    <div className="for-you__featured-info">
                      <span className="for-you__eyebrow">FEATURED TODAY</span>

                      <h2>
                        <Link href={`/book/${featuredBook.id}`}>
                          {featuredBook.title}
                        </Link>
                      </h2>

                      <p className="for-you__featured-author">
                        {featuredBook.author}
                      </p>

                      <p>{featuredBook.subTitle}</p>

                      <div className="for-you__featured-details">
                        <span>★ {featuredBook.averageRating}</span>
                        <span>{featuredBook.keyIdeas} key ideas</span>
                        <span>{featuredBook.type}</span>
                      </div>

                      <Link
                        href={`/book/${featuredBook.id}`}
                        className="for-you__read-button"
                      >
                        Read Summary
                      </Link>
                    </div>
                  </article>
                </section>
              )}

              {recommendedBooks.length > 0 && (
                <section className="for-you__book-section">
                  <div className="for-you__section-heading">
                    <div>
                      <h2>Recommended For You</h2>
                      <p>We think you'll like these</p>
                    </div>
                  </div>

                  <div className="book-grid">
                    {recommendedBooks.map(renderBookCard)}
                  </div>
                </section>
              )}

              {suggestedBooks.length > 0 && (
                <section className="for-you__book-section">
                  <div className="for-you__section-heading">
                    <div>
                      <h2>Suggested Books</h2>
                      <p>Browse those books</p>
                    </div>
                  </div>

                  <div className="book-grid">
                    {suggestedBooks.map(renderBookCard)}
                  </div>
                </section>
              )}
            </>
          )}
        </div>
      </main>
    </>
  );
}
