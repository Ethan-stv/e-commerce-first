"use client";
import { useState, useEffect, useMemo } from "react";
import {
  Search,
  RefreshCw,
  Package,
  CheckCircle,
  XCircle,
  Clock,
  Loader2,
  AlertCircle,
  User,
  X,
  ChevronLeft,
  ChevronRight,
  Eye,
} from "lucide-react";
import { useAuthStore } from "../../../store/auth";
import { motion, AnimatePresence } from "framer-motion";

interface OrderItem {
  id: number;
  orderId: number;
  productId: string;
  variantId?: number;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  sizeName?: string;
  colorName?: string;
  colorHex?: string;
  productName?: string;
  productImage?: string;
}

interface Order {
  id: number;
  userId: number;
  ordersNumber: string;
  totalAmount: number;
  country: string;
  firstName: string;
  lastName: string;
  company: string;
  deliveryOption: string;
  address: string;
  appartment: string;
  postalCode: string;
  city: string;
  phone: string;
  taxAmout: number;
  shippingAmount: number;
  discountAmount: number;
  finalAmount: number;
  statusId: number;
  promoCode: string;
  createdAt: string;
  updatedAt: string;
  email?: string;
}

interface OrderDetails extends Order {
  orderItems: OrderItem[];
}

interface OrderStatus {
  id: number;
  name: string;
  color: string;
  bg: string;
  icon: React.ComponentType<{ className?: string }>;
}

export default function OrdersScreen() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedUserId, setSelectedUserId] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [pageIndex, setPageIndex] = useState<number>(0);
  const [pageSize] = useState<number>(10);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const [successMessage, setSuccessMessage] = useState<string>("");
  const [selectedOrder, setSelectedOrder] = useState<OrderDetails | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [loadingDetails, setLoadingDetails] = useState<boolean>(false);

  const { accessToken } = useAuthStore();

  const API_BASE_URL = "http://localhost:5160/Orders";

  const orderStatuses: OrderStatus[] = [
    {
      id: 1,
      name: "Pending",
      color: "text-yellow-800",
      bg: "bg-yellow-100",
      icon: Clock,
    },
    {
      id: 2,
      name: "Processing",
      color: "text-blue-800",
      bg: "bg-blue-100",
      icon: RefreshCw,
    },
    {
      id: 3,
      name: "Shipped",
      color: "text-purple-800",
      bg: "bg-purple-100",
      icon: Package,
    },
    {
      id: 4,
      name: "Completed",
      color: "text-green-800",
      bg: "bg-green-100",
      icon: CheckCircle,
    },
    {
      id: 5,
      name: "Cancelled",
      color: "text-red-800",
      bg: "bg-red-100",
      icon: XCircle,
    },
  ];

  const fetchUserOrders = async (userId: string): Promise<void> => {
    if (!accessToken) return setError("Authentication required.");
    setLoading(true);
    setError("");
    const url = `${API_BASE_URL}/GetUsersOrders/${userId}?PageSize=${pageSize}&PageIndex=${
      pageIndex + 1
    }`;
    try {
      const response = await fetch(url, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
          response.status === 404
            ? `No orders found for user ${userId}`
            : response.status === 403
            ? "Access denied. Admin only."
            : response.status === 401
            ? "Please log in again."
            : `Error ${response.status}: ${errorText}`
        );
      }

      const data: Order[] = await response.json();
      setOrders(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error");
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchOrderDetails = async (orderId: number): Promise<void> => {
    if (!accessToken) return;
    setLoadingDetails(true);
    try {
      const response = await fetch(
        `${API_BASE_URL}/GetOrderDetails/${orderId}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to load order details");
      }

      const data: OrderDetails = await response.json();
      setSelectedOrder(data);
      setIsModalOpen(true);
    } catch (err) {
      setError("Failed to load order details");
      setTimeout(() => setError(""), 5000);
    } finally {
      setLoadingDetails(false);
    }
  };

  const changeOrderStatus = async (
    orderId: number,
    newStatusId: number
  ): Promise<void> => {
    if (!accessToken) return;
    try {
      const response = await fetch(`${API_BASE_URL}/ChangeOrderStatus`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ orderId, statusId: newStatusId }),
      });
      if (!response.ok) throw new Error("Failed to update status");
      setSuccessMessage("Status updated");
      setTimeout(() => setSuccessMessage(""), 3000);
      if (selectedUserId) fetchUserOrders(selectedUserId);
    } catch (err) {
      setError("Update failed");
      setTimeout(() => setError(""), 5000);
    }
  };

  const handleLoadOrders = () => {
    if (selectedUserId) {
      setPageIndex(0);
      fetchUserOrders(selectedUserId);
    }
  };

  const filteredOrders = useMemo(() => {
    return orders.filter(
      (order) =>
        order.id.toString().includes(searchTerm) ||
        order.ordersNumber.includes(searchTerm) ||
        `${order.firstName} ${order.lastName}`
          .toLowerCase()
          .includes(searchTerm.toLowerCase())
    );
  }, [orders, searchTerm]);

  const getStatusInfo = (statusId: number): OrderStatus =>
    orderStatuses.find((s) => s.id === statusId) || orderStatuses[0];

  const formatDate = (date: string) =>
    new Date(date).toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    });

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(amount || 0);

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-6 font-satoshi">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-gray-900">
            Orders Management
          </h1>
          <p className="text-gray-600 mt-1">View and manage customer orders</p>
        </motion.div>

        {/* User ID Input */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-xl shadow-sm p-6 mb-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <User className="w-4 h-4 inline mr-1" />
                User ID
              </label>
              <input
                type="number"
                value={selectedUserId}
                onChange={(e) => setSelectedUserId(e.target.value)}
                placeholder="Enter user ID"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
              <p className="text-xs text-gray-500 mt-1">
                Required to load orders
              </p>
            </div>
            <div className="flex items-end">
              <button
                onClick={handleLoadOrders}
                disabled={loading || !selectedUserId}
                className="w-full px-4 py-3 mb-5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-colors"
              >
                {loading ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <>
                    <RefreshCw className="w-5 h-5" />
                    Load Orders
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>

        {/* Search */}
        {orders.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-xl shadow-sm p-4 mb-6"
          >
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by ID, order number, or customer name..."
                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
            </div>
          </motion.div>
        )}

        {/* Messages */}
        <AnimatePresence>
          {successMessage && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg mb-6 flex items-center"
            >
              <CheckCircle className="w-5 h-5 mr-2" />
              {successMessage}
            </motion.div>
          )}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6 flex items-center"
            >
              <AlertCircle className="w-5 h-5 mr-2" />
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Orders Table */}
        {loading ? (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-xl shadow-sm p-6 animate-pulse"
              >
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-3"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        ) : orders.length > 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white rounded-xl shadow-sm overflow-hidden"
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Order
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Customer
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Amount
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Status & Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  <AnimatePresence>
                    {filteredOrders.map((order, idx) => {
                      const status = getStatusInfo(order.statusId);
                      const StatusIcon = status.icon;
                      return (
                        <motion.tr
                          key={order.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          transition={{ delay: idx * 0.05 }}
                          className="hover:bg-gray-50 transition-colors"
                        >
                          <td className="px-6 py-4">
                            <div>
                              <div className="font-medium text-gray-900">
                                #{order.id}
                              </div>
                              <div className="text-sm text-gray-500">
                                {order.ordersNumber}
                              </div>
                              <div className="text-xs text-gray-400 mt-1">
                                {formatDate(order.createdAt)}
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div>
                              <div className="font-medium text-gray-900">
                                {order.firstName} {order.lastName}
                              </div>
                              <div className="text-sm text-gray-500">
                                {order.phone}
                              </div>
                              <div className="text-xs text-gray-500">
                                {order.city}, {order.country}
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div>
                              <div className="font-semibold text-gray-900">
                                {formatCurrency(order.finalAmount)}
                              </div>
                              <div className="text-xs text-gray-500">
                                Subtotal: {formatCurrency(order.totalAmount)}
                              </div>
                              {order.discountAmount > 0 && (
                                <div className="text-xs text-green-600">
                                  -{formatCurrency(order.discountAmount)}{" "}
                                  discount
                                </div>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex flex-col gap-2">
                              <span
                                className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${status.bg} ${status.color}`}
                              >
                                <StatusIcon className="w-3.5 h-3.5 mr-1" />
                                {status.name}
                              </span>
                              <div className="flex gap-1">
                                <button
                                  onClick={() => fetchOrderDetails(order.id)}
                                  disabled={loadingDetails}
                                  className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-2.5 py-1 rounded flex items-center gap-1 transition-colors"
                                >
                                  {loadingDetails ? (
                                    <Loader2 className="w-3 h-3 animate-spin" />
                                  ) : (
                                    <Eye className="w-3 h-3" />
                                  )}
                                  View
                                </button>
                                <select
                                  value={order.statusId}
                                  onChange={(e) =>
                                    changeOrderStatus(
                                      order.id,
                                      parseInt(e.target.value)
                                    )
                                  }
                                  className="text-xs border border-gray-300 rounded px-2 py-1 text-gray-700 focus:ring-2 focus:ring-blue-500"
                                  disabled={order.statusId === 5}
                                >
                                  {orderStatuses.map((s) => (
                                    <option key={s.id} value={s.id}>
                                      {s.name}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            </div>
                          </td>
                        </motion.tr>
                      );
                    })}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="bg-gray-50 px-6 py-4 border-t flex flex-col sm:flex-row justify-between items-center gap-3">
              <div className="text-sm text-gray-700">
                Showing{" "}
                <span className="font-medium">{filteredOrders.length}</span> of{" "}
                <span className="font-medium">{orders.length}</span> orders
                {searchTerm && (
                  <span className="text-gray-500"> (filtered)</span>
                )}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    const prev = Math.max(0, pageIndex - 1);
                    setPageIndex(prev);
                    fetchUserOrders(selectedUserId);
                  }}
                  disabled={pageIndex === 0 || loading}
                  className="px-4 py-2 bg-white border rounded-lg text-sm flex items-center gap-1 disabled:opacity-50 hover:bg-gray-50 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </button>
                <span className="px-4 py-2 text-sm">Page {pageIndex + 1}</span>
                <button
                  onClick={() => {
                    const next = pageIndex + 1;
                    setPageIndex(next);
                    fetchUserOrders(selectedUserId);
                  }}
                  disabled={filteredOrders.length < pageSize || loading}
                  className="px-4 py-2 bg-white border rounded-lg text-sm flex items-center gap-1 disabled:opacity-50 hover:bg-gray-50 transition-colors"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ) : selectedUserId ? (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              No Orders Found
            </h3>
            <p className="text-gray-500">This user has no orders yet.</p>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <User className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Enter User ID
            </h3>
            <p className="text-gray-500">
              Please enter a user ID to view their orders.
            </p>
          </div>
        )}

        {/* Order Details Modal */}
        <AnimatePresence>
          {isModalOpen && selectedOrder && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
              onClick={() => setIsModalOpen(false)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-6 border-b border-gray-200">
                  <div className="flex justify-between items-center">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">
                        Order #{selectedOrder.id}
                      </h2>
                      <p className="text-gray-600 mt-1">
                        Order ID: {selectedOrder.ordersNumber}
                      </p>
                    </div>
                    <button
                      onClick={() => setIsModalOpen(false)}
                      className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                </div>

                <div className="p-6 space-y-8">
                  {/* Customer & Shipping */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">
                        Customer
                      </h3>
                      <div className="space-y-2 text-sm text-gray-700">
                        <p>
                          <strong>Name:</strong> {selectedOrder.firstName}{" "}
                          {selectedOrder.lastName}
                        </p>
                        <p>
                          <strong>Phone:</strong> {selectedOrder.phone}
                        </p>
                        <p>
                          <strong>Company:</strong>{" "}
                          {selectedOrder.company || "—"}
                        </p>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-3">
                        Shipping Address
                      </h3>
                      <div className="space-y-2 text-sm text-gray-700">
                        <p>
                          <strong>Address:</strong> {selectedOrder.address}
                        </p>
                        <p>
                          <strong>City:</strong> {selectedOrder.city}
                        </p>
                        <p>
                          <strong>ZIP:</strong> {selectedOrder.postalCode}
                        </p>
                        <p>
                          <strong>Country:</strong> {selectedOrder.country}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Items */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      Items ({selectedOrder.orderItems?.length || 0})
                    </h3>
                    <div className="border border-gray-200 rounded-lg overflow-hidden">
                      <table className="w-full">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                              Product
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                              Variant
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                              Price
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                              Qty
                            </th>
                            <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">
                              Total
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {selectedOrder.orderItems?.map((item) => (
                            <tr key={item.id} className="hover:bg-gray-50">
                              <td className="px-4 py-3">
                                <div className="flex items-center gap-3">
                                  <div>
                                    <div className="font-medium text-gray-900">
                                      {item.productName ||
                                        `Product #${item.productId}`}
                                    </div>
                                    <div className="text-xs text-gray-500">
                                      ID: {item.productId}
                                    </div>
                                  </div>
                                </div>
                              </td>
                              <td className="px-4 py-3 text-sm">
                                {item.sizeName && (
                                  <div>Size: {item.sizeName}</div>
                                )}
                                {item.colorName && (
                                  <div className="flex items-center gap-2">
                                    Color: {item.colorName}
                                    {item.colorHex && (
                                      <div
                                        className="w-4 h-4 rounded border border-gray-300"
                                        style={{
                                          backgroundColor: item.colorHex,
                                        }}
                                      />
                                    )}
                                  </div>
                                )}
                              </td>
                              <td className="px-4 py-3 text-sm">
                                {formatCurrency(item.unitPrice)}
                              </td>
                              <td className="px-4 py-3 text-sm">
                                {item.quantity}
                              </td>
                              <td className="px-4 py-3 text-sm font-medium">
                                {formatCurrency(item.totalPrice)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Summary */}
                  <div className="bg-gray-50 rounded-xl p-5">
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">
                      Order Summary
                    </h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Subtotal:</span>
                        <span>{formatCurrency(selectedOrder.totalAmount)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Shipping:</span>
                        <span>
                          {formatCurrency(selectedOrder.shippingAmount)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Tax:</span>
                        <span>{formatCurrency(selectedOrder.taxAmout)}</span>
                      </div>
                      {selectedOrder.discountAmount > 0 && (
                        <div className="flex justify-between text-green-600">
                          <span>Discount:</span>
                          <span>
                            -{formatCurrency(selectedOrder.discountAmount)}
                          </span>
                        </div>
                      )}
                      <div className="flex justify-between border-t pt-2 font-semibold text-base">
                        <span>Total Paid:</span>
                        <span>{formatCurrency(selectedOrder.finalAmount)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Extra Info */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                    <div>
                      <p>
                        <strong>Created:</strong>{" "}
                        {formatDate(selectedOrder.createdAt)}
                      </p>
                      <p>
                        <strong>Updated:</strong>{" "}
                        {formatDate(selectedOrder.updatedAt)}
                      </p>
                    </div>
                    <div>
                      <p>
                        <strong>Delivery:</strong>{" "}
                        {selectedOrder.deliveryOption}
                      </p>
                      <p>
                        <strong>Promo Code:</strong>{" "}
                        {selectedOrder.promoCode || "None"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="px-6 py-4 border-t bg-gray-50 flex justify-end">
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="px-5 py-2.5 bg-gray-700 text-white rounded-lg hover:bg-gray-800 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
