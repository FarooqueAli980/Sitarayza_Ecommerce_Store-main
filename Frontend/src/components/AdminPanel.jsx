import React, { useState, useEffect } from "react";
import { Upload, X } from "lucide-react";
import axios from "axios";

function AdminPanel() {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    category: "men",
    size: [],
    color: [],
    image: null,
  });

  const [imagePreview, setImagePreview] = useState(null);
  const [uploadedProducts, setUploadedProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [sizeInput, setSizeInput] = useState("");
  const [colorInput, setColorInput] = useState("");

  const categories = [
    { value: "men", label: "Men's Section" },
    { value: "women", label: "Women's Section" },
    { value: "child", label: "Kids Section" },
  ];

  // Load uploaded products from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("adminProducts");
    if (saved) {
      setUploadedProducts(JSON.parse(saved));
    }
  }, []);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, image: file });
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const addSize = () => {
    if (sizeInput.trim() && !formData.size.includes(sizeInput.trim())) {
      setFormData({
        ...formData,
        size: [...formData.size, sizeInput.trim()],
      });
      setSizeInput("");
    }
  };

  const addColor = () => {
    if (colorInput.trim() && !formData.color.includes(colorInput.trim())) {
      setFormData({
        ...formData,
        color: [...formData.color, colorInput.trim()],
      });
      setColorInput("");
    }
  };

  const removeSize = (index) => {
    setFormData({
      ...formData,
      size: formData.size.filter((_, i) => i !== index),
    });
  };

  const removeColor = (index) => {
    setFormData({
      ...formData,
      color: formData.color.filter((_, i) => i !== index),
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: "", text: "" });

    try {
      // Validate form
      if (
        !formData.title ||
        !formData.description ||
        !formData.price ||
        !formData.image
      ) {
        setMessage({
          type: "error",
          text: "Please fill in all required fields.",
        });
        setLoading(false);
        return;
      }

      if (formData.size.length === 0 || formData.color.length === 0) {
        setMessage({
          type: "error",
          text: "Please add at least one size and one color.",
        });
        setLoading(false);
        return;
      }

      // Create FormData for multipart upload
      const uploadData = new FormData();
      uploadData.append("title", formData.title);
      uploadData.append("description", formData.description);
      uploadData.append("price", formData.price);
      uploadData.append("category", formData.category);
      uploadData.append("size", JSON.stringify(formData.size));
      uploadData.append("color", JSON.stringify(formData.color));
      uploadData.append("image", formData.image);

      // Try to upload to backend
      try {
        const response = await axios.post(
          "http://localhost:5000/api/products/upload",
          uploadData,
          {
            headers: { "Content-Type": "multipart/form-data" },
          }
        );

        // Save to localStorage as well for local persistence
        const newProduct = {
          id: Date.now(),
          ...formData,
          image: imagePreview,
        };
        const updated = [...uploadedProducts, newProduct];
        setUploadedProducts(updated);
        localStorage.setItem("adminProducts", JSON.stringify(updated));

        setMessage({
          type: "success",
          text: "Product uploaded successfully!",
        });

        // Reset form
        setFormData({
          title: "",
          description: "",
          price: "",
          category: "men",
          size: [],
          color: [],
          image: null,
        });
        setImagePreview(null);
      } catch (backendError) {
        // Fallback to localStorage if backend fails
        const newProduct = {
          id: Date.now(),
          ...formData,
          image: imagePreview,
        };
        const updated = [...uploadedProducts, newProduct];
        setUploadedProducts(updated);
        localStorage.setItem("adminProducts", JSON.stringify(updated));

        setMessage({
          type: "success",
          text: "Product saved locally! (Backend connection unavailable)",
        });

        setFormData({
          title: "",
          description: "",
          price: "",
          category: "men",
          size: [],
          color: [],
          image: null,
        });
        setImagePreview(null);
      }
    } catch (error) {
      console.error("Error:", error);
      setMessage({
        type: "error",
        text: "Error uploading product. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = (id) => {
    const updated = uploadedProducts.filter((p) => p.id !== id);
    setUploadedProducts(updated);
    localStorage.setItem("adminProducts", JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Admin Panel
          </h1>
          <p className="text-gray-600">Manage and upload new products</p>
        </div>

        {/* Message Alert */}
        {message.text && (
          <div
            className={`mb-6 p-4 rounded-lg ${
              message.type === "success"
                ? "bg-green-100 text-green-800 border border-green-300"
                : "bg-red-100 text-red-800 border border-red-300"
            }`}
          >
            {message.text}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Upload Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Upload className="h-6 w-6" />
                Upload New Product
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Category Selection */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Category *
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {categories.map((cat) => (
                      <button
                        key={cat.value}
                        type="button"
                        onClick={() =>
                          setFormData({ ...formData, category: cat.value })
                        }
                        className={`p-3 rounded-lg border-2 font-medium transition ${
                          formData.category === cat.value
                            ? "border-blue-500 bg-blue-50 text-blue-700"
                            : "border-gray-300 text-gray-700 hover:border-gray-400"
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Title */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Product Title *
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) =>
                      setFormData({ ...formData, title: e.target.value })
                    }
                    placeholder="e.g., Men's T-shirt"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Description *
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        description: e.target.value,
                      })
                    }
                    placeholder="Product description"
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                  />
                </div>

                {/* Price */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Price (PKR) *
                  </label>
                  <input
                    type="number"
                    value={formData.price}
                    onChange={(e) =>
                      setFormData({ ...formData, price: e.target.value })
                    }
                    placeholder="Enter price"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                {/* Sizes */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Sizes *
                  </label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={sizeInput}
                      onChange={(e) => setSizeInput(e.target.value)}
                      placeholder="e.g., SM, MD, LG, XL"
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      type="button"
                      onClick={addSize}
                      className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.size.map((size, idx) => (
                      <span
                        key={idx}
                        className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full flex items-center gap-2"
                      >
                        {size}
                        <button
                          type="button"
                          onClick={() => removeSize(idx)}
                          className="hover:text-blue-600"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Colors */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Colors *
                  </label>
                  <div className="flex gap-2 mb-2">
                    <input
                      type="text"
                      value={colorInput}
                      onChange={(e) => setColorInput(e.target.value)}
                      placeholder="e.g., Black, White, Red"
                      className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      type="button"
                      onClick={addColor}
                      className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                    >
                      Add
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {formData.color.map((color, idx) => (
                      <span
                        key={idx}
                        className="bg-green-100 text-green-800 px-3 py-1 rounded-full flex items-center gap-2"
                      >
                        {color}
                        <button
                          type="button"
                          onClick={() => removeColor(idx)}
                          className="hover:text-green-600"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Image Upload */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Product Image *
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    {imagePreview ? (
                      <div className="relative inline-block">
                        <img
                          src={imagePreview}
                          alt="Preview"
                          className="max-h-48 rounded-lg"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            setImagePreview(null);
                            setFormData({ ...formData, image: null });
                          }}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <label className="cursor-pointer">
                        <Upload className="h-8 w-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-gray-600">
                          Click to upload or drag and drop
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          PNG, JPG up to 10MB
                        </p>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageChange}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-blue-600 to-blue-800 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition disabled:opacity-50"
                >
                  {loading ? "Uploading..." : "Upload Product"}
                </button>
              </form>
            </div>
          </div>

          {/* Uploaded Products List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg p-6 sticky top-20 max-h-96 overflow-y-auto">
              <h3 className="text-xl font-bold mb-4">
                Recent Uploads ({uploadedProducts.length})
              </h3>

              {uploadedProducts.length === 0 ? (
                <p className="text-gray-500 text-center py-8">
                  No products uploaded yet.
                </p>
              ) : (
                <div className="space-y-3">
                  {uploadedProducts.slice(-5).map((product) => (
                    <div key={product.id} className="bg-gray-50 p-3 rounded-lg">
                      <p className="font-semibold text-sm text-gray-800 truncate">
                        {product.title}
                      </p>
                      <p className="text-xs text-gray-600 capitalize">
                        {product.category === "child"
                          ? "Kids"
                          : product.category}
                      </p>
                      <p className="text-sm font-bold text-blue-600">
                        PKR {product.price}
                      </p>
                      <button
                        onClick={() => deleteProduct(product.id)}
                        className="mt-2 w-full text-xs bg-red-500 text-white py-1 rounded hover:bg-red-600 transition"
                      >
                        Delete
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminPanel;
