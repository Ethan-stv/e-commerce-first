"use client";

import React, { useState, useEffect } from "react";
import {
  Plus,
  Edit2,
  Trash2,
  Package,
  Search,
  X,
  Save,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useAuthStore } from "../../../store/auth";

const API_BASE = "http://localhost:5155";

interface Product {
  id: number;
  name: string;
  description?: string;
  category?: string;
  price: number;
  photoUrl?: string;
  variants?: ProductVariant[];
}

interface ProductVariant {
  id: number;
  productId: number;
  sizeName?: string;
  colorName?: string;
  quantity: number;
  sku?: string;
}

interface Category {
  id: number;
  name: string;
  description?: string;
}

interface Size {
  id: number;
  name: string;
}

interface Color {
  id: number;
  name: string;
}

export default function ProductScreen() {
  const { accessToken } = useAuthStore();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [sizes, setSizes] = useState<Size[]>([]);
  const [colors, setColors] = useState<Color[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showVariantModal, setShowVariantModal] = useState(false);
  const [createLoading, setCreateLoading] = useState(false);
  const [variantLoading, setVariantLoading] = useState(false);

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const [pageSize] = useState(9);

  const [createForm, setCreateForm] = useState({
    name: "",
    description: "",
    categoryId: "" as string,
    price: "" as string,
    photoFile: null as File | null,
  });

  const [editForm, setEditForm] = useState({
    id: 0,
    name: "",
    description: "",
    categoryId: "" as string,
    price: "" as string,
    photoFile: null as File | null,
  });

  const [variantForm, setVariantForm] = useState({
    productId: 0,
    sizeName: "",
    colorName: "",
    quantity: "" as string,
    sku: "",
  });

  useEffect(() => {
    fetchProducts();
    fetchCategories();
    fetchSizes();
    fetchColors();
  }, [currentPage]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `${API_BASE}/Products/GetAll?page=${currentPage}&pageSize=${pageSize}`,
      );
      if (response.ok) {
        const data = await response.json();
        if (data.products && data.totalPages && data.totalProducts) {
          setProducts(data.products);
          setTotalPages(data.totalPages);
          setTotalProducts(data.totalProducts);
        } else if (Array.isArray(data)) {
          setProducts(data);
          setTotalPages(Math.ceil(data.length / pageSize));
          setTotalProducts(data.length);
        }
      } else {
        console.error("Error fetching products:", response.status);
        const fallbackResponse = await fetch(
          `${API_BASE}/Products/GetAll?page=1&pageSize=100`,
        );
        const fallbackData = await fallbackResponse.json();
        if (Array.isArray(fallbackData)) {
          setProducts(fallbackData);
          setTotalPages(Math.ceil(fallbackData.length / pageSize));
          setTotalProducts(fallbackData.length);
        }
      }
    } catch (error) {
      console.error("Error fetching products:", error);
      try {
        const fallbackResponse = await fetch(
          `${API_BASE}/Products/GetAll?page=1&pageSize=100`,
        );
        const fallbackData = await fallbackResponse.json();
        if (Array.isArray(fallbackData)) {
          setProducts(fallbackData);
          setTotalPages(Math.ceil(fallbackData.length / pageSize));
          setTotalProducts(fallbackData.length);
        }
      } catch (fallbackError) {
        console.error("Fallback fetch failed:", fallbackError);
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const hardcodedCategories: Category[] = [
        { id: 1, name: "T-shirts", description: "t-shirt" },
        { id: 2, name: "Shirts", description: "shirt" },
        { id: 3, name: "Jeans", description: "Denim pants" },
        { id: 4, name: "Hoodie", description: "hoodie" },
      ];
      setCategories(hardcodedCategories);
    } catch (error) {
      console.error("Error fetching categories:", error);
      const fallbackCategories: Category[] = [
        { id: 1, name: "T-shirts", description: "t-shirt" },
        { id: 2, name: "Shirts", description: "shirt" },
        { id: 3, name: "Jeans", description: "Denim pants" },
        { id: 4, name: "Hoodie", description: "hoodie" },
      ];
      setCategories(fallbackCategories);
    }
  };

  const fetchSizes = async () => {
    try {
      const hardcodedSizes: Size[] = [
        { id: 1, name: "S" },
        { id: 2, name: "M" },
        { id: 3, name: "L" },
        { id: 4, name: "XL" },
        { id: 5, name: "XXL" },
        { id: 6, name: "3XL" },
        { id: 7, name: "4XL" },
      ];
      setSizes(hardcodedSizes);
    } catch (error) {
      console.error("Error fetching sizes:", error);
      const fallbackSizes: Size[] = [
        { id: 1, name: "S" },
        { id: 2, name: "M" },
        { id: 3, name: "L" },
        { id: 4, name: "XL" },
        { id: 5, name: "XXL" },
        { id: 6, name: "3XL" },
        { id: 7, name: "4XL" },
      ];
      setSizes(fallbackSizes);
    }
  };

  const fetchColors = async () => {
    try {
      const hardcodedColors: Color[] = [
        { id: 1, name: "Red" },
        { id: 2, name: "Blue" },
        { id: 3, name: "Green" },
        { id: 4, name: "Black" },
        { id: 5, name: "White" },
        { id: 6, name: "Yellow" },
        { id: 7, name: "Orange" },
        { id: 8, name: "Purple" },
        { id: 9, name: "Pink" },
        { id: 10, name: "Brown" },
      ];
      setColors(hardcodedColors);
    } catch (error) {
      console.error("Error fetching colors:", error);
      const fallbackColors: Color[] = [
        { id: 1, name: "Red" },
        { id: 2, name: "Blue" },
        { id: 3, name: "Green" },
        { id: 4, name: "Black" },
        { id: 5, name: "White" },
        { id: 6, name: "Yellow" },
        { id: 7, name: "Orange" },
        { id: 8, name: "Purple" },
        { id: 9, name: "Pink" },
        { id: 10, name: "Brown" },
      ];
      setColors(fallbackColors);
    }
  };

  const handleCreateSubmit = async () => {
    if (!accessToken) {
      alert("You must be logged in to create products");
      return;
    }

    if (!createForm.name.trim()) {
      alert("Please enter product name");
      return;
    }
    if (!createForm.categoryId) {
      alert("Please select a category");
      return;
    }
    if (!createForm.price || parseFloat(createForm.price) <= 0) {
      alert("Please enter a valid price");
      return;
    }

    setCreateLoading(true);
    const formData = new FormData();
    formData.append("name", createForm.name);
    formData.append("description", createForm.description);
    formData.append("categoryId", createForm.categoryId);
    formData.append("price", createForm.price);
    if (createForm.photoFile) {
      formData.append("photo", createForm.photoFile);
    }

    try {
      const response = await fetch(`${API_BASE}/Products/Create`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        body: formData,
      });

      if (response.ok) {
        setShowCreateModal(false);
        setCreateForm({
          name: "",
          description: "",
          categoryId: "",
          price: "",
          photoFile: null,
        });
        fetchProducts();
        alert("Product created successfully!");
      } else {
        const errorData = await response.text();
        alert(`Error: ${response.status} - ${errorData}`);
      }
    } catch (error) {
      console.error("Error creating product:", error);
      alert("Failed to create product");
    } finally {
      setCreateLoading(false);
    }
  };

  const handleUpdateSubmit = async () => {
    if (!accessToken) {
      alert("You must be logged in to update products");
      return;
    }

    if (!editForm.name.trim()) {
      alert("Please enter product name");
      return;
    }
    if (!editForm.categoryId) {
      alert("Please select a category");
      return;
    }
    if (!editForm.price || parseFloat(editForm.price) <= 0) {
      alert("Please enter a valid price");
      return;
    }

    const formData = new FormData();
    formData.append("id", editForm.id.toString());
    formData.append("name", editForm.name);
    formData.append("description", editForm.description);
    formData.append("categoryId", editForm.categoryId);
    formData.append("price", editForm.price);
    if (editForm.photoFile) {
      formData.append("photo", editForm.photoFile);
    }

    try {
      const response = await fetch(
        `${API_BASE}/Products/Update/${editForm.id}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
          body: formData,
        },
      );

      if (response.ok) {
        setShowEditModal(false);
        fetchProducts();
        alert("Product updated successfully!");
      } else {
        const errorData = await response.text();
        alert(`Error: ${response.status} - ${errorData}`);
      }
    } catch (error) {
      console.error("Error updating product:", error);
      alert("Failed to update product");
    }
  };

  const handleDeleteProduct = async (id: number) => {
    if (!accessToken) {
      alert("You must be logged in to delete products");
      return;
    }

    const url = `${API_BASE}/Products/Delete/${id}`;

    try {
      const response = await fetch(url, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });

      const text = await response.text();

      if (response.ok) {
        alert("✅ Product deleted successfully!");
        await fetchProducts();
      } else {
        alert(`Error ${response.status}: ${text || "Failed to delete"}`);
      }
    } catch (error) {
      console.error("Fetch failed:", error);
    }
  };

  const handleAddVariantSubmit = async () => {
    if (!accessToken) {
      alert("You must be logged in to add variants");
      return;
    }

    if (!variantForm.sizeName && !variantForm.colorName) {
      alert("Please select either size or color for the variant");
      return;
    }
    if (!variantForm.quantity || parseInt(variantForm.quantity) < 0) {
      alert("Please enter a valid quantity");
      return;
    }

    setVariantLoading(true);

    try {
      const variantData = {
        productId: variantForm.productId,
        sizeName: variantForm.sizeName || null,
        colorName: variantForm.colorName || null,
        quantity: parseInt(variantForm.quantity),
        sku: variantForm.sku || null,
      };

      const response = await fetch(`${API_BASE}/Products/Products/variant`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify(variantData),
      });

      if (response.ok) {
        setShowVariantModal(false);
        setVariantForm({
          productId: 0,
          sizeName: "",
          colorName: "",
          quantity: "",
          sku: "",
        });
        fetchProducts();
        alert("Variant added successfully!");
      } else {
        const errorText = await response.text();
        console.error("Variant creation failed:", {
          status: response.status,
          statusText: response.statusText,
          error: errorText,
        });
        alert(
          `Error ${response.status}: ${errorText || "Failed to add variant"}`,
        );
      }
    } catch (error) {
      console.error("Error adding variant:", error);
      alert("Network error: Failed to add variant.");
    } finally {
      setVariantLoading(false);
    }
  };

  const handleDeleteVariant = async (variantId: number) => {
    if (!accessToken) {
      alert("You must be logged in to delete variants");
      return;
    }

    try {
      const response = await fetch(
        `${API_BASE}/Products/DeleteVariant/${variantId}?variantId=${variantId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        },
      );

      if (response.ok) {
        fetchProducts();
        alert("Variant deleted successfully!");
      } else {
        const errorData = await response.text();
        console.error("Delete variant error:", errorData);

        await tryAlternativeDeleteVariant(variantId);
      }
    } catch (error) {
      console.error("Error deleting variant:", error);
      alert("Failed to delete variant");
    }
  };

  const tryAlternativeDeleteVariant = async (variantId: number) => {
    try {
      const endpoints = [
        `${API_BASE}/Products/DeleteVariant/${variantId}?variantId=${variantId}`,
        `${API_BASE}/Products/DeleteVariant/${variantId}`,
        `${API_BASE}/Products/variant/${variantId}`,
        `${API_BASE}/ProductVariants/${variantId}`,
      ];

      for (const endpoint of endpoints) {
        try {
          console.log(`Trying endpoint: ${endpoint}`);
          const response = await fetch(endpoint, {
            method: "DELETE",
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          });

          if (response.ok) {
            fetchProducts();
            alert("Variant deleted successfully!");
            return;
          } else {
            console.log(
              `Endpoint ${endpoint} failed with status: ${response.status}`,
            );
          }
        } catch (error) {
          console.error(`Error with endpoint ${endpoint}:`, error);
        }
      }

      alert("Failed to delete variant. Please check the API endpoint.");
    } catch (error) {
      console.error("Error in alternative delete method:", error);
    }
  };

  const openEditModal = (product: Product) => {
    const categoryId =
      categories.find((cat) => cat.name === product.category)?.id.toString() ||
      "";

    setEditForm({
      id: product.id,
      name: product.name,
      description: product.description || "",
      categoryId: categoryId,
      price: product.price.toString(),
      photoFile: null,
    });
    setShowEditModal(true);
  };

  const openVariantModal = (productId: number) => {
    setVariantForm({
      productId,
      sizeName: "",
      colorName: "",
      quantity: "",
      sku: "",
    });
    setShowVariantModal(true);
  };

  const getCategoryName = (categoryId: string) => {
    const category = categories.find((cat) => cat.id.toString() === categoryId);
    return category ? category.name : `Category ${categoryId}`;
  };

  const getSizeName = (sizeName?: string) => {
    return sizeName || "";
  };

  const getColorName = (colorName?: string) => {
    return colorName || "";
  };

  const getFilteredAndPaginatedProducts = () => {
    const filtered = products.filter((p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()),
    );

    if (searchTerm === "") {
      return filtered;
    }

    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    return filtered.slice(startIndex, endIndex);
  };

  const filteredProducts = getFilteredAndPaginatedProducts();

  const getPageNumbers = () => {
    const pageNumbers = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) {
          pageNumbers.push(i);
        }
        pageNumbers.push("...");
        pageNumbers.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pageNumbers.push(1);
        pageNumbers.push("...");
        for (let i = totalPages - 3; i <= totalPages; i++) {
          pageNumbers.push(i);
        }
      } else {
        pageNumbers.push(1);
        pageNumbers.push("...");
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pageNumbers.push(i);
        }
        pageNumbers.push("...");
        pageNumbers.push(totalPages);
      }
    }

    return pageNumbers;
  };

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6 font-satoshi">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="bg-black p-3 rounded-xl">
                <Package className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-800">
                  Product Management
                </h1>
                <p className="text-gray-500">Manage your product inventory</p>
              </div>
            </div>
            <button
              onClick={() => setShowCreateModal(true)}
              className="flex items-center gap-2 bg-black text-white px-6 py-3 rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl"
            >
              <Plus className="w-5 h-5" />
              Add Product
            </button>
          </div>

          <div className="relative mb-4">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="flex justify-between items-center text-sm text-gray-600">
            <div>
              Showing {filteredProducts.length} of {totalProducts} products
            </div>
            <div>
              Page {currentPage} of {totalPages}
            </div>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all"
                >
                  <div className="h-120 bg-gradient-to-br from-gray-100 to-gray-200 relative">
                    {product.photoUrl ? (
                      <img
                        src={product.photoUrl}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <Package className="w-16 h-16 text-gray-400" />
                      </div>
                    )}
                    <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full shadow-md">
                      <span className="text-blue-600 font-bold">
                        ${product.price}
                      </span>
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                      {product.name}
                    </h3>
                    <p className="text-gray-600 text-sm mb-2">
                      Category: {getCategoryName(product.category || "")}
                    </p>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {product.description || "No description"}
                    </p>

                    {product.variants && product.variants.length > 0 && (
                      <div className="mb-4">
                        <p className="text-xs text-gray-500 mb-2">
                          Variants ({product.variants.length})
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {product.variants.slice(0, 3).map((variant) => (
                            <div
                              key={variant.id}
                              className="bg-gray-100 px-2 py-1 rounded text-xs flex items-center gap-1"
                            >
                              {variant.sizeName && (
                                <span>{getSizeName(variant.sizeName)}</span>
                              )}
                              {variant.colorName && (
                                <span>{getColorName(variant.colorName)}</span>
                              )}
                              <span className="text-gray-500">
                                ×{variant.quantity}
                              </span>
                              <button
                                onClick={() => handleDeleteVariant(variant.id)}
                                className="ml-1 text-red-500 hover:text-red-700"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="flex gap-2">
                      <button
                        onClick={() => openVariantModal(product.id)}
                        className="flex-1 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors text-sm font-medium"
                      >
                        + Variant
                      </button>
                      <button
                        onClick={() => openEditModal(product)}
                        className="bg-blue-500 text-white p-2 rounded-lg hover:bg-blue-600 transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(product.id)}
                        className="bg-red-500 text-white p-2 rounded-lg hover:bg-red-600 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {totalPages > 1 && (
              <div className="mt-8 flex justify-center items-center gap-2">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`flex items-center gap-1 px-4 py-2 rounded-lg ${
                    currentPage === 1
                      ? "text-gray-400 cursor-not-allowed"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </button>

                <div className="flex gap-1">
                  {getPageNumbers().map((pageNumber, index) => (
                    <button
                      key={index}
                      onClick={() =>
                        typeof pageNumber === "number"
                          ? handlePageChange(pageNumber)
                          : null
                      }
                      className={`w-10 h-10 flex items-center justify-center rounded-lg ${
                        currentPage === pageNumber
                          ? "bg-black text-white"
                          : typeof pageNumber === "number"
                            ? "hover:bg-gray-100 text-gray-700"
                            : "text-gray-400 cursor-default"
                      }`}
                      disabled={typeof pageNumber !== "number"}
                    >
                      {pageNumber}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`flex items-center gap-1 px-4 py-2 rounded-lg ${
                    currentPage === totalPages
                      ? "text-gray-400 cursor-not-allowed"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}

            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No products found</p>
                {searchTerm && (
                  <p className="text-gray-400 mt-2">
                    No results for "{searchTerm}"
                  </p>
                )}
              </div>
            )}
          </>
        )}

        {showCreateModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">
                  Create Product
                </h2>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                  disabled={createLoading}
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Name *
                  </label>
                  <input
                    type="text"
                    value={createForm.name}
                    onChange={(e) =>
                      setCreateForm({ ...createForm, name: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    disabled={createLoading}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    value={createForm.description}
                    onChange={(e) =>
                      setCreateForm({
                        ...createForm,
                        description: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows={3}
                    disabled={createLoading}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Category *
                  </label>
                  <select
                    value={createForm.categoryId}
                    onChange={(e) =>
                      setCreateForm({
                        ...createForm,
                        categoryId: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    disabled={createLoading}
                  >
                    <option value="">Select a category</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id.toString()}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                  {categories.length === 0 && (
                    <p className="text-red-500 text-xs mt-1">
                      No categories available
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Price *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={createForm.price}
                    onChange={(e) =>
                      setCreateForm({
                        ...createForm,
                        price: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    disabled={createLoading}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Photo
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      setCreateForm({
                        ...createForm,
                        photoFile: e.target.files?.[0] || null,
                      })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    disabled={createLoading}
                  />
                </div>
                <button
                  onClick={handleCreateSubmit}
                  disabled={createLoading}
                  className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {createLoading ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                  ) : (
                    <Save className="w-5 h-5" />
                  )}
                  {createLoading ? "Creating..." : "Create Product"}
                </button>
              </div>
            </div>
          </div>
        )}

        {showEditModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">
                  Edit Product
                </h2>
                <button
                  onClick={() => setShowEditModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Name *
                  </label>
                  <input
                    type="text"
                    value={editForm.name}
                    onChange={(e) =>
                      setEditForm({ ...editForm, name: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    value={editForm.description}
                    onChange={(e) =>
                      setEditForm({ ...editForm, description: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows={3}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Category *
                  </label>
                  <select
                    value={editForm.categoryId}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        categoryId: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">Select a category</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id.toString()}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Price *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={editForm.price}
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        price: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    New Photo (optional)
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) =>
                      setEditForm({
                        ...editForm,
                        photoFile: e.target.files?.[0] || null,
                      })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <button
                  onClick={handleUpdateSubmit}
                  className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all font-medium flex items-center justify-center gap-2"
                >
                  <Save className="w-5 h-5" />
                  Update Product
                </button>
              </div>
            </div>
          </div>
        )}

        {showVariantModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-800">
                  Add Variant
                </h2>
                <button
                  onClick={() => setShowVariantModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                  disabled={variantLoading}
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Size
                  </label>
                  <select
                    value={variantForm.sizeName}
                    onChange={(e) =>
                      setVariantForm({
                        ...variantForm,
                        sizeName: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    disabled={variantLoading}
                  >
                    <option value="">Select size (optional)</option>
                    {sizes.map((size) => (
                      <option key={size.id} value={size.name}>
                        {size.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Color
                  </label>
                  <select
                    value={variantForm.colorName}
                    onChange={(e) =>
                      setVariantForm({
                        ...variantForm,
                        colorName: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    disabled={variantLoading}
                  >
                    <option value="">Select color (optional)</option>
                    {colors.map((color) => (
                      <option key={color.id} value={color.name}>
                        {color.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Quantity *
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={variantForm.quantity}
                    onChange={(e) =>
                      setVariantForm({
                        ...variantForm,
                        quantity: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    disabled={variantLoading}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    SKU (optional)
                  </label>
                  <input
                    type="text"
                    value={variantForm.sku}
                    onChange={(e) =>
                      setVariantForm({ ...variantForm, sku: e.target.value })
                    }
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    disabled={variantLoading}
                  />
                </div>
                <button
                  onClick={handleAddVariantSubmit}
                  disabled={variantLoading}
                  className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white py-3 rounded-lg hover:from-green-600 hover:to-green-700 transition-all font-medium flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {variantLoading ? (
                    <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                  ) : (
                    <Plus className="w-5 h-5" />
                  )}
                  {variantLoading ? "Adding..." : "Add Variant"}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
