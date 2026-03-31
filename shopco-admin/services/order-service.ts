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
      OrdersNumber: Math.floor(orderData.ordersNumber / 1000),
      TotalAmount: orderData.totalAmount,
      Country: orderData.country,
      FirstName: orderData.firstName,
      LastName: orderData.lastName,
      Company: orderData.company,
      DeliveryOption: orderData.deliveryOption,
      Address: orderData.address,
      Appartment: orderData.appartment,
      PostalCode: orderData.postalCode,
      City: orderData.city,
      Phone: orderData.phone,
      TaxAmout: orderData.taxAmout,
      ShippingAmount: orderData.shippingAmount,
      DiscountAmount: orderData.discountAmount,
      FinalAmount: orderData.finalAmount,
      StatusId: orderData.statusId,
      PromoCode: orderData.promoCode,
    };

    console.log("Original orderData:", orderData);
    console.log("Sending to API:", JSON.stringify(apiRequest, null, 2));

    const response = await fetch(`${this.baseURL}/Add`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(apiRequest ),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(
        `Failed to create order: ${response.status} ${response.statusText} - ${errorText}`
      );
    }

    return await response.json();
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