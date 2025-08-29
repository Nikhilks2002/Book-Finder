import React, { useState, useEffect } from "react";
import "./App.css";

const API_BASE = "https://openlibrary.org/search.json";
const COVERS_BASE = "https://covers.openlibrary.org/b/id/";

const categories = [
  "Fiction",
  "Science",
  "History",
  "Romance",
  "Fantasy",
  "Technology",
  "Biography",
];

export default function BookFinderApp() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const fetchBooks = async (searchQuery) => {
    if (!searchQuery.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}?title=${encodeURIComponent(searchQuery)}`);
      const data = await res.json();
      setBooks(data.docs || []);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = (e) => {
    e.preventDefault();
    fetchBooks(query);
  };

  const toggleMode = () => setDarkMode(!darkMode);

  const handleCategoryClick = (category) => {
    setQuery(category);
    fetchBooks(category);
  };

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
      document.body.classList.remove("light");
    } else {
      document.body.classList.add("light");
      document.body.classList.remove("dark");
    }
  }, [darkMode]);

  const BookCard = ({ book }) => {
    const cover = book.cover_i ? `${COVERS_BASE}${book.cover_i}-M.jpg` : null;
    return (
      <div className="card">
        {cover ? <img src={cover} alt={book.title} className="cover" /> : <div className="no-cover">No Cover</div>}
        <div className="info">
          <h3>{book.title}</h3>
          <p>{book.author_name ? book.author_name.join(", ") : "Unknown Author"}</p>
          <p className="year">First Published: {book.first_publish_year || "—"}</p>
        </div>
      </div>
    );
  };

  return (
    <div className="app">
      <header>
        <h1>Book Finder</h1>
        <p>Search your favorite books easily</p>
        <button className="mode-toggle" onClick={toggleMode}>
          {darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        </button>
      </header>

      <div className="categories">
        {categories.map((cat) => (
          <button key={cat} onClick={() => handleCategoryClick(cat)}>
            {cat}
          </button>
        ))}
      </div>

      <form className="search-form" onSubmit={onSubmit}>
        <input
          type="text"
          placeholder="Search by title..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {loading && <p className="loading">Loading...</p>}

      <div className="grid">
        {books.map((book) => (
          <BookCard key={book.key} book={book} />
        ))}
      </div>
    </div>
  );
}
