import { useParams } from "react-router";

function BookDetail() {
  const { id } = useParams();

  return <p className="book-detail">Book ID: {id}</p>;
}

export default BookDetail;
