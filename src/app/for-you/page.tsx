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

  return (
    <>
      <Sidebar />

      <main className="for-you for-you--with-sidebar">
        {loading ? (
          <h1>Loading books...</h1>
        ) : error ? (
          <p>{error}</p>
        ) : (
          <>
            <h1>For You</h1>
            <p>Explore your next great read.</p>

            <section className="book-grid">
              {books.map((book) => {
                const isSaved = savedBookIds.includes(book.id);

                return (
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

                    <span>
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
              })}
            </section>
          </>
        )}
      </main>
    </>
  );
}
