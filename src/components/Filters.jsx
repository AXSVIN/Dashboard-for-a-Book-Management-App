import React from "react";

const Filters = ({
  search,
  setSearch,
  genreFilter,
  setGenreFilter,
  statusFilter,
  setStatusFilter,
  books, 
}) => {
   
  const genres = ["All", ...new Set(books.map((b) => b.genre))];
  const statuses = ["All", ...new Set(books.map((b) => b.status))];


  const handleRefresh = () => {
    setSearch("");
    setGenreFilter("All");
    setStatusFilter("All");
  };

  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6 items-center">
     
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search by title or author..."
        className="p-2 border rounded-md w-full md:w-1/3"
      />

      
      <select
        value={genreFilter}
        onChange={(e) => setGenreFilter(e.target.value)}
        className="p-2 border rounded-md w-full md:w-1/4"
      >
        {genres.map((genre) => (
          <option key={genre} value={genre}>
            {genre}
          </option>
        ))}
      </select>

      
      <select
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
        className="p-2 border rounded-md w-full md:w-1/4"
      >
        {statuses.map((status) => (
          <option key={status} value={status}>
            {status}
          </option>
        ))}
      </select>

      
      <button
        onClick={handleRefresh}
        className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors duration-200"
      >
        Refresh
      </button>
    </div>
  );
};

export default Filters;
