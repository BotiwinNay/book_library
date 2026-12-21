import { Route, Routes } from "react-router";
import Home from "./pages/Home.jsx";
import Books from "./pages/Books.jsx";
import BookDetail from "./pages/BookDetail.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/books" element={<Books />}>
        <Route path=":id" element={<BookDetail />} />
      </Route>
    </Routes>
  );
}

export default App;
