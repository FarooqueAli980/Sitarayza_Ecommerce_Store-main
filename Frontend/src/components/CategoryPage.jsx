import React, { useState } from "react";
import { products } from "../data/products";
import { useDispatch } from "react-redux";
import { addItem } from "@/app/slices/cartSlice";
import { Link, useNavigate } from "react-router-dom";
import { Search } from "lucide-react";

function CategoryPage({ category }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = products.filter((p) => p.category === category);

  const searchedProducts = searchQuery
    ? filteredProducts.filter(
        (p) =>
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : filteredProducts;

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

  const handleGlobalSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const categoryName = {
    men: "Men's Collection",
    women: "Women's Collection",
    child: "Kids Collection",
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Category Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">{categoryName[category]}</h1>
          <p className="text-blue-100">
            Showing {searchedProducts.length} product{searchedProducts.length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex gap-3 flex-wrap">
          {category !== "men" && (
            <button
              onClick={() => navigate("/men")}
              className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition font-medium"
            >
              View Men's
            </button>
          )}
          {category !== "women" && (
            <button
              onClick={() => navigate("/women")}
              className="px-4 py-2 bg-pink-500 text-white rounded-lg hover:bg-pink-600 transition font-medium"
            >
              View Women's
            </button>
          )}
          {category !== "child" && (
            <button
              onClick={() => navigate("/kids")}
              className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition font-medium"
            >
              View Kids
            </button>
          )}
        </div>
      </div>

      {/* Search Section */}
      <div className="max-w-7xl mx-auto px-4 mb-8">
        <form onSubmit={handleGlobalSearch} className="mb-6">
          <div className="flex items-center gap-2 bg-white rounded-lg border border-gray-300 px-4 py-3 focus-within:ring-2 focus-within:ring-blue-500">
            <input
              type="text"
              placeholder="Search within category or globally..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent text-sm outline-none placeholder:text-gray-400 text-gray-800"
              autoComplete="off"
            />
            <button
              type="submit"
              title="Search globally"
              className="p-2 hover:bg-gray-100 rounded transition"
            >
              <Search className="h-4 w-4 text-gray-600" />
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            {searchQuery ? "Press enter or click search icon to search across all products" : "Type to search within this category"}
          </p>
        </form>
      </div>

      {/* Products Grid */}
      <div className="max-w-7xl mx-auto px-4 pb-12">
        {searchedProducts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">
              {searchQuery
                ? "No products found matching your search."
                : "No products available in this category."}
            </p>
            <Link
              to="/shop"
              className="mt-4 inline-block px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
            >
              Browse All Products
            </Link>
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

export default CategoryPage;
