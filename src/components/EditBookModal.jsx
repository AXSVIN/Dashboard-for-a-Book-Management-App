import React, { useState, useEffect } from "react";

const EditBookModal = ({ book, onSave, onCancel }) => {
  const [formData, setFormData] = useState({ ...book });

  useEffect(() => {
    setFormData({ ...book });
  }, [book]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: name === "year" ? parseInt(value) : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
        <h2 className="text-xl font-semibold mb-4">Edit Book</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-4">
          <input type="text" name="title" value={formData.title} onChange={handleChange} placeholder="Title" required className="px-4 py-2 rounded-lg border border-gray-300" />
          <input type="text" name="author" value={formData.author} onChange={handleChange} placeholder="Author" required className="px-4 py-2 rounded-lg border border-gray-300" />
          <input type="text" name="genre" value={formData.genre} onChange={handleChange} placeholder="Genre" required className="px-4 py-2 rounded-lg border border-gray-300" />
          <input type="number" name="year" value={formData.year} onChange={handleChange} placeholder="Published Year" required className="px-4 py-2 rounded-lg border border-gray-300" />
          <select name="status" value={formData.status} onChange={handleChange} required className="px-4 py-2 rounded-lg border border-gray-300">
            <option value="Available">Available</option>
            <option value="Issued">Issued</option>
          </select>
          <div className="flex justify-end gap-2 mt-2">
            <button type="button" onClick={onCancel} className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">Save Changes</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditBookModal;
