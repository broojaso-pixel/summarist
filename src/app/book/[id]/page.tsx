"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Sidebar from "@/components/Sidebar";
import {
  getSavedBooks,
  saveBook,
  removeSavedBook,
  type SavedBook,
} from "@/lib/savedBooks";

function BookDetailsContent() {
  const params = useParams();
  const id = params.id as string;

  const [book, setBook] = useState<SavedBook | null>(null);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setSaved(getSavedBooks().some((item) => item.id === id));

    async function fetchBook() {
      try {
        const response = await fetch(
          "https://us-central1-summaristt.cloudfunctions.net/getBooks?status=recommended",
        );

        if (!response.ok) {
          throw new Error("Unable to load this book.");
        }

        const books: SavedBook[] = await response.json();

        const foundBook = books.find((item) => item.id === id);

        if (foundBook) {
          setBook(foundBook);
        } else {
          const savedBook = getSavedBooks().find((item) => item.id === id);

          if (savedBook) {
            setBook(savedBook);
          } else {
            setError("Book not found.");
          }
        }
      } catch (err) {
        const savedBook = getSavedBooks().find((item) => item.id === id);

        if (savedBook) {
          setBook(savedBook);
        } else {
          setError(
            err instanceof Error ? err.message : "Something went wrong.",
          );
        }
      } finally {
        setLoading(false);
      }
    }

    fetchBook();
  }, [id]);

  function handleSaveBook() {
    if (!book) return;

    if (saved) {
      removeSavedBook(book.id);
      setSaved(false);
    } else {
      saveBook(book);
      setSaved(true);
    }
  }

  return (
    <>
      <Sidebar />

      <main className="for-you for-you--with-sidebar">
        {loading ? (
          <h1>Loading book...</h1>
        ) : error ? (
          <p>{error}</p>
        ) : book ? (
          <section className="book-details">
            <Link href="/for-you">← Back to For You</Link>

            <div className="book-details__main">
              <img
                src={book.imageLink}
                alt={book.title}
                className="book-details__image"
              />

              <div className="book-details__info">
                <h1>{book.title}</h1>

                <p>By {book.author}</p>

                <p>{book.subTitle}</p>

                <p>⭐ {book.averageRating} / 5</p>

                {book.totalRating !== undefined && (
                  <p>{book.totalRating} ratings</p>
                )}

                <p>{book.keyIdeas} key ideas</p>

                <p>{book.type}</p>

                <p>{book.subscriptionRequired ? "Premium" : "Free"}</p>

                <button
                  type="button"
                  className="book-card__save"
                  onClick={handleSaveBook}
                >
                  {saved ? "Remove from My Library" : "Save to My Library"}
                </button>
              </div>
            </div>

            {book.tags && book.tags.length > 0 && (
              <div>
                <h2>Topics</h2>
                <p>{book.tags.join(" • ")}</p>
              </div>
            )}

            {book.bookDescription && (
              <div>
                <h2>About This Book</h2>
                <p>{book.bookDescription}</p>
              </div>
            )}

            {book.authorDescription && (
              <div>
                <h2>About the Author</h2>
                <p>{book.authorDescription}</p>
              </div>
            )}

            {book.summary && (
              <div>
                <h2>Book Summary</h2>
                <p>{book.summary}</p>
              </div>
            )}

            {book.audioLink && (
              <div>
                <h2>Listen to the Book</h2>
                <audio controls preload="none">
                  <source src={book.audioLink} type="audio/mpeg" />
                  Your browser does not support audio playback.
                </audio>
              </div>
            )}
          </section>
        ) : null}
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
