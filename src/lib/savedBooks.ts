export type SavedBook = {
  id: string;
  title: string;
  author: string;
  subTitle: string;
  imageLink: string;
  averageRating: number;
  keyIdeas: number;
  type: string;
  summary: string;
  subscriptionRequired: boolean;

  // Additional book details
  totalRating?: number;
  audioLink?: string;
  status?: string;
  tags?: string[];
  bookDescription?: string;
  authorDescription?: string;
};

const STORAGE_KEY = "summarist-saved-books";

export function getSavedBooks(): SavedBook[] {
  if (typeof window === "undefined") return [];

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

export function saveBook(book: SavedBook): void {
  const books = getSavedBooks();

  if (!books.some((savedBook) => savedBook.id === book.id)) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...books, book]));
  }
}

export function removeSavedBook(id: string): void {
  const books = getSavedBooks();

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(books.filter((book) => book.id !== id)),
  );
}
