import { Link } from "react-router";

function BookCard({ id, title, author, genre, availability, url }) {
  return (
    <article className="book-card" id={id}>
      <h2>{title}</h2>
      <p>Author: {author}</p>
      <p>Genre: {genre}</p>
      <p>Availability: {availability}</p>
      <Link to={url}>View book</Link>
    </article>
  );
}

export default BookCard;
