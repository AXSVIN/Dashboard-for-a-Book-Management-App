import React from "react";

const BookTable = ({ books, onEdit, onDelete }) => {
  return (
    <table className="min-w-full bg-white table-auto">
      <thead className="bg-gray-50 border-b border-gray-200">
        <tr>
          <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Title</th>
          <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Author</th>
          <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Genre</th>
          <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Published</th>
          <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
          <th className="px-6 py-3 text-center text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-200">
        {books.length === 0 && (
          <tr>
            <td colSpan="6" className="p-4 text-center text-gray-500">
              No books found.
            </td>
          </tr>
        )}
        {books.map((book) => (
          <tr key={book._id} className="hover:bg-gray-50">
            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{book.title}</td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{book.author}</td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{book.genre}</td>
            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{book.year}</td>
            <td className="px-6 py-4 whitespace-nowrap">
              <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                book.status === "Available" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
              }`}>
                {book.status}
              </span>
            </td>
            <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
              <button
                onClick={() => onEdit(book)}
                className="text-blue-600 hover:text-blue-900 mr-2"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(book._id)}
                className="text-red-600 hover:text-red-900"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default BookTable;
