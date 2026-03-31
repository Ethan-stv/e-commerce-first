export interface AddOrderRequest {
  userId: number;
  ordersNumber: number;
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
  orderItems: OrderItemRequest[];
}

export interface OrderItemRequest {
  productId: string;
  variantId?: number;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  sizeName?: string;
  colorName?: string;
  colorHex?: string;
}

export interface Order {
  id: number;
  userId: number;
  ordersNumber: number;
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
}

class OrderService {
  private baseURL = "http://localhost:5160/Orders";

  async addOrder(orderData: AddOrderRequest, token: string): Promise<Order> {
    const apiRequest = {
      UserId: orderData.userId,
      OrdersNumber: Math.floor(orderData.ordersNumber / 1000000).toString(),
      TotalAmount: orderData.totalAmount,
      Country: orderData.country,
      FirstName: orderData.firstName,
      LastName: orderData.lastName,
      Company: orderData.company || "",
      DeliveryOption: orderData.deliveryOption,
      Address: orderData.address,
      Appartment: orderData.appartment || "",
      PostalCode: orderData.postalCode,
      City: orderData.city,
      Phone: orderData.phone,
      TaxAmout: orderData.taxAmout,
      ShippingAmount: orderData.shippingAmount,
      DiscountAmount: orderData.discountAmount,
      FinalAmount: orderData.finalAmount,
      StatusId: orderData.statusId,
      PromoCode: orderData.promoCode || "",
      OrderItems: orderData.orderItems.map((item) => ({
        ProductId: item.productId,
        VariantId:
          item.variantId !== undefined && item.variantId !== null
            ? item.variantId
            : null,
        Quantity: item.quantity,
        UnitPrice: item.unitPrice,
        TotalPrice: item.totalPrice,
        SizeName: item.sizeName || "",
        ColorName: item.colorName || "",
        ColorHex: item.colorHex || "",
      })),
    };

    console.log("=== DEBUG ORDER REQUEST ===");
    console.log("Full API request:", JSON.stringify(apiRequest, null, 2));

    console.log("Order Items Details:");
    apiRequest.OrderItems.forEach((item, index) => {
      console.log(`Item ${index}:`, {
        ProductId: item.ProductId,
        ProductIdType: typeof item.ProductId,
        VariantId: item.VariantId,
        VariantIdType: typeof item.VariantId,
        Quantity: item.Quantity,
        UnitPrice: item.UnitPrice,
      });
    });

    try {
      const response = await fetch(`${this.baseURL}/Add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(apiRequest),
      });

      console.log("=== RESPONSE INFO ===");
      console.log("Status:", response.status, response.statusText);

      if (!response.ok) {
        let errorText = await response.text();
        console.log("Full error response:", errorText);

        try {
          const errorJson = JSON.parse(errorText);
          console.log("Parsed error JSON:", errorJson);
        } catch {
          console.log("Error response is not JSON");
        }

        throw new Error(
          `Failed to create order: ${response.status} ${response.statusText} - ${errorText}`
        );
      }

      const result = await response.json();
      console.log("Success response:", result);
      return result;
    } catch (error) {
      console.log("Fetch error:", error);
      throw error;
    }
  }

  async cancelOrder(orderId: number, token: string): Promise<boolean> {
    const response = await fetch(`${this.baseURL}/Cancel`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ orderId }),
    });

    if (!response.ok) {
      throw new Error(`Failed to cancel order: ${response.statusText}`);
    }

    return response.ok;
  }

  async getUsersOrders(
    userId: number,
    token: string,
    pageSize: number = 10,
    pageIndex: number = 0
  ): Promise<Order[]> {
    const response = await fetch(
      `${this.baseURL}/GetOrders/${userId}?pageSize=${pageSize}&pageIndex=${pageIndex}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch orders: ${response.statusText}`);
    }

    return await response.json();
  }
}

export const orderService = new OrderService();
