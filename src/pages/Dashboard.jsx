import React, { useState, useEffect } from "react";
import BookTable from "../components/BookTable";
import BookCardList from "../components/BookCardList";
import AddBookForm from "../components/AddBookForm";
import EditBookModal from "../components/EditBookModal";
import DeleteModal from "../components/DeleteModal";
import Filters from "../components/Filters";
import Pagination from "../components/Pagination";  

const initialBooks = [
  { _id: "1", title: "To Kill a Mockingbird", author: "Harper Lee", genre: "Fiction", year: 1960, status: "Available" },
  { _id: "2", title: "1984", author: "George Orwell", genre: "Dystopian", year: 1949, status: "Issued" },
  { _id: "3", title: "The Great Gatsby", author: "F. Scott Fitzgerald", genre: "Classic", year: 1925, status: "Available" },
  { _id: "4", title: "Pride and Prejudice", author: "Jane Austen", genre: "Romance", year: 1813, status: "Available" },
  { _id: "5", title: "Dune", author: "Frank Herbert", genre: "Science Fiction", year: 1965, status: "Issued" },
  { _id: "6", title: "Brave New World", author: "Aldous Huxley", genre: "Dystopian", year: 1932, status: "Available" },
  { _id: "7", title: "The Catcher in the Rye", author: "J.D. Salinger", genre: "Fiction", year: 1951, status: "Available" },
  { _id: "8", title: "The Hobbit", author: "J.R.R. Tolkien", genre: "Fantasy", year: 1937, status: "Issued" },
  { _id: "9", title: "Fahrenheit 451", author: "Ray Bradbury", genre: "Dystopian", year: 1953, status: "Available" },
  { _id: "10", title: "Jane Eyre", author: "Charlotte Bronte", genre: "Romance", year: 1847, status: "Available" },
  { _id: "11", title: "Moby Dick", author: "Herman Melville", genre: "Classic", year: 1851, status: "Issued" },
  { _id: "12", title: "War and Peace", author: "Leo Tolstoy", genre: "Historical", year: 1869, status: "Available" },
  { _id: "13", title: "The Lord of the Rings", author: "J.R.R. Tolkien", genre: "Fantasy", year: 1954, status: "Issued" },
  { _id: "14", title: "Crime and Punishment", author: "Fyodor Dostoevsky", genre: "Classic", year: 1866, status: "Available" },
  { _id: "15", title: "The Alchemist", author: "Paulo Coelho", genre: "Fiction", year: 1988, status: "Available" },
  { _id: "16", title: "The Chronicles of Narnia", author: "C.S. Lewis", genre: "Fantasy", year: 1950, status: "Issued" },
  { _id: "17", title: "Wuthering Heights", author: "Emily Bronte", genre: "Romance", year: 1847, status: "Available" },
  { _id: "18", title: "The Odyssey", author: "Homer", genre: "Epic", year: -800, status: "Available" },
  { _id: "19", title: "Frankenstein", author: "Mary Shelley", genre: "Horror", year: 1818, status: "Issued" },
  { _id: "20", title: "Dracula", author: "Bram Stoker", genre: "Horror", year: 1897, status: "Available" },
];


const Dashboard = () => {
    
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [genreFilter, setGenreFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [adding, setAdding] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [deletingBookId, setDeletingBookId] = useState(null);

  useEffect(() => {
    setBooks(initialBooks);
  }, []);

  const handleAddBook = (book) => {
    const newBook = { ...book, _id: Date.now().toString() };
    setBooks([newBook, ...books]);
    setAdding(false);
  };

  const handleUpdateBook = (updatedBook) => {
    setBooks(books.map((b) => (b._id === updatedBook._id ? updatedBook : b)));
    setEditingBook(null);
  };

  const handleDeleteBook = (id) => {
    setBooks(books.filter((b) => b._id !== id));
    setDeletingBookId(null);
  };

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase());
    const matchesGenre = genreFilter === "All" || book.genre === genreFilter;
    const matchesStatus = statusFilter === "All" || book.status === statusFilter;
    return matchesSearch && matchesGenre && matchesStatus;
  });

  const totalPages = Math.ceil(filteredBooks.length / itemsPerPage);
  const paginatedBooks = filteredBooks.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="p-4 sm:p-8 bg-gray-100 min-h-screen">
      <div className="bg-white p-6 rounded-lg shadow-xl max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Book Management Dashboard</h1>

        <div className="flex justify-start mb-6">
          <button
            onClick={() => setAdding(!adding)}
            className="px-6 py-3 bg-green-500 text-white font-semibold rounded-lg hover:bg-green-600 transition-colors duration-200 shadow-md"
          >
            Add New Book
          </button>
        </div>

        {adding && <AddBookForm onAdd={handleAddBook} onCancel={() => setAdding(false)} />}

        <Filters
          search={search}
          setSearch={setSearch}
          genreFilter={genreFilter}
          setGenreFilter={setGenreFilter}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          books={books}
        />

        <div className="hidden md:block">
          <BookTable books={paginatedBooks} onEdit={setEditingBook} onDelete={setDeletingBookId} />
        </div>

        <div className="md:hidden">
          <BookCardList books={paginatedBooks} onEdit={setEditingBook} onDelete={setDeletingBookId} />
        </div>

        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          setCurrentPage={setCurrentPage}
        />
      </div>

      {editingBook && (
        <EditBookModal
          book={editingBook}
          onCancel={() => setEditingBook(null)}
          onSave={handleUpdateBook}
        />
      )}

      {deletingBookId && (
        <DeleteModal
          onCancel={() => setDeletingBookId(null)}
          onConfirm={() => handleDeleteBook(deletingBookId)}
        />
      )}
    </div>
  );
};

export default Dashboard;
