import React, { useState } from "react";
import { Search } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Filter = ({ selectedCategory, onCategoryChange }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
    }
  };

  const categories = [
    { id: "all", label: "All Products" },
    { id: "men", label: "Men's" },
    { id: "women", label: "Women's" },
    { id: "child", label: "Kids" },
  ];

  return (
    <div className="border rounded-lg p-4 bg-white">
      {/* Search in Category Section */}
      <form onSubmit={handleSearch} className="mb-4">
        <div className="flex items-center gap-1 rounded-lg border px-3 py-2 bg-white border-gray-300 focus-within:ring-2 focus-within:ring-blue-500">
          <input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search products…"
            className="flex-1 bg-transparent text-sm outline-none placeholder:text-gray-400 text-black"
            autoComplete="off"
          />
          <button
            type="submit"
            className="p-1 hover:bg-gray-100 rounded transition"
            aria-label="Search"
            title="Search products"
          >
            <Search className="h-4 w-4 text-gray-600" />
          </button>
        </div>
      </form>

      {/* Category Buttons */}
      <h3 className="font-bold text-lg mb-3 text-gray-800">Category</h3>
      <div className="flex flex-col gap-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onCategoryChange(cat.id)}
            className={`px-4 py-2 rounded-lg font-medium transition text-sm ${
              selectedCategory === cat.id
                ? "bg-blue-500 text-white shadow-md"
                : "bg-gray-200 text-gray-800 hover:bg-gray-300"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Filter;
