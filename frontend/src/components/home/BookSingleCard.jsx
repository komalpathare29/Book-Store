import { Link } from "react-router-dom";
import { PiBookOpenTextLight } from "react-icons/pi";
import { BiUserCircle, BiShow } from "react-icons/bi";
import { AiOutlineEdit } from "react-icons/ai";
import { MdOutlineDelete } from "react-icons/md";
import { BsInfoCircle } from "react-icons/bs";
import BookModel from "./BookModel";
import { useState } from "react";

const BookSingleCard = ({ book }) => {
  const [showModel, setShowModel] = useState(false);

  return (
    <div
      key={book._id}
      className="relative border-2 border-gray-500 rounded-lg px-4 py-4 hover:shadow-xl bg-cover bg-center text-white"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80')`,
      }}
    >
      {/* Dark Overlay for better readability */}
      <div className="bg-black bg-opacity-60 p-4 rounded-lg">
        <h2 className="absolute top-1 right-2 px-4 py-1 bg-red-300 text-black rounded-lg">
          {book.publishYear}
        </h2>

        <h4 className="my-2 text-gray-200">ID: {book._id}</h4>

        <div className="flex justify-start items-center gap-x-2">
          <PiBookOpenTextLight className="text-red-300 text-2xl" />
          <h2 className="my-1 text-white">{book.title}</h2>
        </div>

        <div className="flex justify-start items-center gap-x-2">
          <BiUserCircle className="text-red-300 text-2xl" />
          <h2 className="my-1 text-white">{book.author}</h2>
        </div>

        <div className="flex justify-between items-center gap-x-4 mt-4 p-2">
          <BiShow
            className="text-3xl text-blue-300 hover:text-white cursor-pointer"
            onClick={() => setShowModel(true)}
          />
          <Link to={`/books/details/${book._id}`}>
            <BsInfoCircle className="text-2xl text-green-300 hover:text-white" />
          </Link>
          <Link to={`/books/edit/${book._id}`}>
            <AiOutlineEdit className="text-2xl text-yellow-300 hover:text-white" />
          </Link>
          <Link to={`/books/delete/${book._id}`}>
            <MdOutlineDelete className="text-2xl text-red-400 hover:text-white" />
          </Link>
        </div>
      </div>

      {/* Book Model Modal */}
      {showModel && (
        <BookModel book={book} onClose={() => setShowModel(false)} />
      )}
    </div>
  );
};

export default BookSingleCard;
