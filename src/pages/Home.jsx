import { Link } from "react-router";

function Home() {
  return (
    <main>
      <h1>Welcome to the Book Catalog</h1>
      <p>Browse our collection of fiction and science books.</p>
      <Link to="/books">Go to the catalog</Link>
    </main>
  );
}

export default Home;
