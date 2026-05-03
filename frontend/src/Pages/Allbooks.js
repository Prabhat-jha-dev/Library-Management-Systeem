import React, { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import "./Allbooks.css";
import axios from "axios";
import { API_URL } from "../apiBase";
import { useContext } from "react";
import { AuthContext } from "../Context/AuthContext";

function Allbooks() {
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionMessage, setActionMessage] = useState("");
  const [bookingId, setBookingId] = useState("");
  const [updatingAvailabilityId, setUpdatingAvailabilityId] = useState("");
  const location = useLocation();
  const { user } = useContext(AuthContext);

  const query = useMemo(() => {
    return new URLSearchParams(location.search).get("q")?.trim().toLowerCase() || "";
  }, [location.search]);

  useEffect(() => {
    const getBooks = async () => {
      try {
        setIsLoading(true);
        const response = await axios.get(API_URL + "api/books/allbooks");
        setBooks(response.data || []);
      } catch (err) {
        setError("Unable to load books right now.");
      } finally {
        setIsLoading(false);
      }
    };

    getBooks();
  }, []);

  const filteredBooks = useMemo(() => {
    if (!query) {
      return books;
    }
    return books.filter((book) => {
      const searchable = [book.bookName, book.author, book.publisher, book.alternateTitle]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return searchable.includes(query);
    });
  }, [books, query]);

  const handleBookRequest = async (book) => {
    try {
      setBookingId(book._id);
      setActionMessage("");
      await axios.post(API_URL + `api/books/request-book/${book._id}`, {
        borrowerId: user?._id,
        borrowerName: user?.userFullName,
      });

      setBooks((prev) =>
        prev.map((item) =>
          item._id === book._id
            ? { ...item, bookCountAvailable: Math.max(0, (item.bookCountAvailable || 0) - 1) }
            : item
        )
      );
      setActionMessage(`"${book.bookName}" reserved successfully. Visit dashboard to track it.`);
      alert(`Reserved: ${book.bookName}`)
    } catch (err) {
      const message = err?.response?.data || "Unable to reserve this book now."
      setActionMessage(message);
      alert(message)
    } finally {
      setBookingId("");
    }
  };

  const increaseAvailability = async (book) => {
    if (!user?.isAdmin) {
      return;
    }

    try {
      setUpdatingAvailabilityId(book._id);
      setActionMessage("");

      const nextCount = Number(book.bookCountAvailable || 0) + 1;
      await axios.put(API_URL + `api/books/updatebook/${book._id}`, {
        isAdmin: user.isAdmin,
        bookCountAvailable: nextCount,
      });

      setBooks((prev) =>
        prev.map((item) =>
          item._id === book._id
            ? { ...item, bookCountAvailable: nextCount }
            : item
        )
      );
      setActionMessage(`Availability increased for "${book.bookName}".`);
      alert(`Availability increased: ${book.bookName}`)
    } catch (err) {
      const message = err?.response?.data || "Unable to update availability."
      setActionMessage(message);
      alert(message)
    } finally {
      setUpdatingAvailabilityId("");
    }
  };

  return (
    <div className="books-page">
      <div className="books-header">
        <h2>Library Books</h2>
        {query && <p>Showing results for "{query}"</p>}
      </div>
      {isLoading && <p className="books-message">Loading books...</p>}
      {error && <p className="books-message error">{error}</p>}
      {actionMessage && <p className="books-message">{actionMessage}</p>}
      <div className="books">
        {!isLoading && filteredBooks.length === 0 && (
          <p className="books-message">No books matched your search.</p>
        )}

        {filteredBooks.map((book, index) => (
          <div className="book-card" key={book._id || index}>
            <img
              src={book.coverImage || "/assets/images/BIN.jpg"}
              alt={book.bookName}
              onError={(e) => {
                e.currentTarget.src = "/assets/images/BIN.jpg";
              }}
            ></img>
            <p className="bookcard-title">{book.bookName}</p>
            <p className="bookcard-author">By {book.author || "Unknown"}</p>
            <p className="bookcard-publisher">{book.publisher || "Publisher N/A"}</p>
            <div className="bookcard-actions">
              <div className="bookcard-category">
                <p>{book.bookCountAvailable > 0 ? `${book.bookCountAvailable} available` : "Out of stock"}</p>
              </div>
              <button
                type="button"
                className="btn-ui book-action-btn"
                onClick={() => handleBookRequest(book)}
                disabled={bookingId === book._id || book.bookCountAvailable <= 0}
              >
                {bookingId === book._id ? "Booking..." : "I want this book"}
              </button>
              {user?.isAdmin && (
                <button
                  type="button"
                  className="btn-ui book-action-btn availability-btn"
                  onClick={() => increaseAvailability(book)}
                  disabled={updatingAvailabilityId === book._id}
                >
                  {updatingAvailabilityId === book._id ? "Updating..." : "+1 copy"}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Allbooks;
