import React, { useState } from "react";

const AddBookForm = ({ onAdd, onCancel }) => {
  const [book, setBook] = useState({
    title: "",
    author: "",
    genre: "",
    year: "",
    status: "Available", 
  });

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!book.title || !book.author || !book.genre || !book.year) return;
    onAdd(book); 
    setBook({ title: "", author: "", genre: "", year: "", status: "Available" });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md relative"
      >
        <h2 className="text-2xl font-bold mb-4">Add New Book</h2>

        <input
          type="text"
          name="title"
          placeholder="Book Title"
          value={book.title}
          onChange={handleChange}
          className="border p-2 w-full mb-3 rounded"
        />

        <input
          type="text"
          name="author"
          placeholder="Author"
          value={book.author}
          onChange={handleChange}
          className="border p-2 w-full mb-3 rounded"
        />

        <input
          type="text"
          name="genre"
          placeholder="Genre"
          value={book.genre}
          onChange={handleChange}
          className="border p-2 w-full mb-3 rounded"
        />

        <input
          type="number"
          name="year"
          placeholder="Year"
          value={book.year}
          onChange={handleChange}
          className="border p-2 w-full mb-3 rounded"
        />

        <select
          name="status"
          value={book.status}
          onChange={handleChange}
          className="border p-2 w-full mb-4 rounded"
        >
          <option value="Available">Available</option>
          <option value="Issued">Issued</option>
        </select>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded bg-blue-500 text-white hover:bg-blue-600"
          >
            Add Book
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddBookForm;
