import React, { useState, useEffect } from "react";
import { products } from "../data/products";
import { useDispatch } from "react-redux";
import { addItem } from "@/app/slices/cartSlice";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { Search } from "lucide-react";

function SearchResults() {
  const [searchParams] = useSearchParams();
  const [localSearch, setLocalSearch] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const query = searchParams.get("q") || "";

  // Filter products based on search query
  const searchedProducts = query
    ? products.filter(
        (p) =>
          p.title.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase()) ||
          (p.category === "child" ? "kids" : p.category).toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const handleAddToCart = (product) => {
    dispatch(
      addItem({
        id: product.id,
        name: product.title,
        price: product.price,
        image: product.image,
        qty: 1,
      })
    );
  };

  const handleLocalSearch = (e) => {
    e.preventDefault();
    if (localSearch.trim()) {
      navigate(`/search?q=${encodeURIComponent(localSearch)}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Search Results</h1>
          <p className="text-blue-100 mb-6">
            Found {searchedProducts.length} result{searchedProducts.length !== 1 ? "s" : ""} for "<strong>{query}</strong>"
          </p>

          {/* Inline Search in Results Page */}
          <form onSubmit={handleLocalSearch} className="mt-6">
            <div className="flex items-center gap-2 rounded-lg bg-white px-4 py-2 max-w-md">
              <input
                type="text"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder="Search again..."
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-gray-400 text-gray-800"
              />
              <button
                type="submit"
                className="p-1 hover:bg-gray-100 rounded transition"
                aria-label="Search"
              >
                <Search className="h-4 w-4 text-blue-600" />
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {!query ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg mb-4">
              Please enter a search term to find products
            </p>
            <Link
              to="/shop"
              className="inline-block px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            >
              Browse All Products
            </Link>
          </div>
        ) : searchedProducts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg mb-4">
              No products found for "{query}"
            </p>
            <p className="text-gray-400 mb-6">
              Try searching for different keywords or browse our categories.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link
                to="/shop"
                className="inline-block px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
              >
                Browse All Products
              </Link>
              <Link
                to="/men"
                className="inline-block px-6 py-2 bg-blue-400 text-white rounded-lg hover:bg-blue-500"
              >
                Men's Section
              </Link>
              <Link
                to="/women"
                className="inline-block px-6 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600"
              >
                Women's Section
              </Link>
              <Link
                to="/kids"
                className="inline-block px-6 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600"
              >
                Kids Section
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {searchedProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  className="h-48 w-full object-cover"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 line-clamp-2">
                    {product.title}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2 my-2">
                    {product.description}
                  </p>
                  <p className="font-bold text-lg text-blue-600">
                    PKR {product.price}
                  </p>
                  <p className="text-xs text-gray-500 mt-1 capitalize">
                    Category:{" "}
                    {product.category === "child"
                      ? "Kids"
                      : product.category.charAt(0).toUpperCase() +
                        product.category.slice(1)}
                  </p>

                  <div className="mt-4 flex gap-2">
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="flex-1 bg-blue-500 text-white px-3 py-2 rounded hover:bg-blue-600 transition font-medium text-sm"
                    >
                      Add to Cart
                    </button>
                    <Link
                      to={`/product/${product.id}`}
                      className="flex-1 bg-gray-200 text-gray-800 px-3 py-2 rounded hover:bg-gray-300 transition text-center font-medium text-sm"
                    >
                      View
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default SearchResults;
