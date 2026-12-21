import { Link, Outlet, useSearchParams } from "react-router";
import BookCard from "../components/BookCard.jsx";
import books from "../data/books.js";

function Books() {
  const [searchParams] = useSearchParams();
  const genre = searchParams.get("genre");
  const visibleBooks = genre
    ? books.filter((book) => book.genre.toLowerCase() === genre.toLowerCase())
    : books;

  return (
    <main>
      <h1>Book Catalog</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/books">All books</Link>
        <Link to="/books?genre=fiction">Fiction</Link>
        <Link to="/books?genre=science">Science</Link>
      </nav>

      {/* The nested route /books/:id is shown here */}
      <Outlet />

      {genre && <p>Selected genre: {genre}</p>}

      <div className="book-list">
        {visibleBooks.map((book) => (
          <BookCard key={book.id} {...book} />
        ))}
      </div>
    </main>
  );
}

export default Books;
