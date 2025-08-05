import { useEffect, useRef, useState } from "react";
import axios from "axios";
import Spinner from "../components/Spinner";
import { Link } from "react-router-dom";
import { MdOutlineAddBox } from "react-icons/md";
import BookTable from "../components/home/BookTable";
import BookCard from "../components/home/BookCard";

const Home = () => {
  const [books, setBook] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showType, setShowType] = useState("table");
  const tableButtonRef = useRef(null);

  useEffect(() => {
    if (tableButtonRef.current) {
      tableButtonRef.current.focus();
    }
    setLoading(true);
    axios
      .get("http://localhost:5555/books")
      .then((response) => {
        setBook(response.data.data);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="p-4">
      {/* Toggle Buttons */}
      <div className="flex justify-center items-center gap-x-4 mb-6">
        <button
          ref={tableButtonRef}
          className="bg-sky-500 hover:bg-sky-700 focus:ring-4 focus:ring-sky-300 text-white px-6 py-2 rounded-lg transition"
          onClick={() => setShowType("table")}
        >
          Table View
        </button>

        <button
          className="bg-sky-500 hover:bg-sky-700 focus:ring-4 focus:ring-sky-300 text-white px-6 py-2 rounded-lg transition"
          onClick={() => setShowType("card")}
        >
          Card View
        </button>
      </div>

      {/* Heading and Add Book */}
      <div className="flex justify-between items-center mb-4">
        <marquee
          behavior="alternate"
          direction="right"
          className="text-2xl font-bold text-sky-700"
        >
          📚 Book Management Project
        </marquee>

        <div className="relative animate-bounce">
          <Link to="/books/create">
            <MdOutlineAddBox className="text-sky-800 text-4xl cursor-pointer" />
          </Link>
          <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-black text-white text-sm px-3 py-1 rounded shadow-md animate-pulse">
            Add book here
          </div>
        </div>
      </div>

      {/* Book List Section */}
      <div className="mt-6">
        {loading ? (
          <Spinner />
        ) : showType === "table" ? (
          <BookTable books={books} />
        ) : (
          <BookCard books={books} />
        )}
      </div>
    </div>
  );
};

export default Home;
