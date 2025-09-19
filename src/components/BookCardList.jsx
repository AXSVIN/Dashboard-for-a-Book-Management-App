import React from "react";

const BookCardList = ({ books, onEdit, onDelete }) => {
  if (books.length === 0) {
    return <div className="p-4 text-center text-gray-500">No books found.</div>;
  }

  return (
    <>
      {books.map((book) => (
        <div key={book._id} className="bg-gray-50 p-4 rounded-lg shadow-sm mb-4 border border-gray-200">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="text-lg font-bold text-gray-900">{book.title}</h3>
              <p className="text-sm text-gray-600">by {book.author}</p>
            </div>
            <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
              book.status === "Available" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
            }`}>
              {book.status}
            </span>
          </div>
          <div className="text-sm text-gray-500 mb-4">
            <p><strong>Genre:</strong> {book.genre}</p>
            <p><strong>Published:</strong> {book.year}</p>
          </div>
          <div className="flex justify-end gap-2">
            <button
              onClick={() => onEdit(book)}
              className="text-blue-600 hover:text-blue-900 text-sm"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(book._id)}
              className="text-red-600 hover:text-red-900 text-sm"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </>
  );
};

export default BookCardList;
