import React from "react";
import "./PopularBooks.css";

const popularBooks = [
  {
    id: 1,
    src: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg",
    title: "Atomic Habits",
  },
  {
    id: 2,
    src: "https://covers.openlibrary.org/b/isbn/9780062316110-L.jpg",
    title: "Sapiens",
  },
  {
    id: 3,
    src: "https://covers.openlibrary.org/b/isbn/9780143130727-L.jpg",
    title: "Ikigai",
  },
  {
    id: 4,
    src: "https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg",
    title: "Clean Code",
  },
  {
    id: 5,
    src: "https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg",
    title: "Deep Work",
  },
  {
    id: 6,
    src: "https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg",
    title: "The Psychology of Money",
  },
];

function PopularBooks() {
  return (
    <div className="popularbooks-container">
      <h2 className="popularbooks-title">Popular Books</h2>
      <div className="popularbooks">
        <div className="popularbook-grid">
          {popularBooks.map((book) => (
            <img
              key={book.id}
              className="popular-book"
              src={book.src}
              alt={book.title}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default PopularBooks;
