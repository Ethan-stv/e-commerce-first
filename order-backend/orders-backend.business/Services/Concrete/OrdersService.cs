using orders_backend.contracts.Responses;
using OrdersBackend.Business.Services.Abstractions;
using OrdersBackend.Contracts.Requests;
using OrdersBackend.Domain.Models;
using OrdersBackend.Domain.Repositories;

namespace OrdersBackend.Business.Services.Concrete;

public class OrdersService : IOrdersService
{
    private readonly IOrdersRepository _orders;
    private readonly IUsersRepository _users;
    private readonly IEmailService _emailService;
    
    public OrdersService(IOrdersRepository orders, IUsersRepository users, IEmailService emailService)
    {
        _orders = orders;
        _users = users;
        _emailService = emailService;
    }

    public async Task<Order> Add(AddOrderRequest orderRequest)
    {
        Order newOrder = new Order
        {
            UserId = orderRequest.UserId,
            OrdersNumber = orderRequest.OrdersNumber.ToString(),
            TotalAmount = orderRequest.TotalAmount,
            Country = orderRequest.Country,
            FirstName = orderRequest.FirstName,
            LastName = orderRequest.LastName,
            Company = orderRequest.Company,
            DeliveryOption = orderRequest.DeliveryOption,
            Address = orderRequest.Address,
            Appartment = orderRequest.Appartment,
            PostalCode = orderRequest.PostalCode,
            City = orderRequest.City,
            Phone = orderRequest.Phone,
            TaxAmout = orderRequest.TaxAmout,
            ShippingAmount = orderRequest.ShippingAmount,
            DiscountAmount = orderRequest.DiscountAmount,
            FinalAmount = orderRequest.FinalAmount,
            StatusId = orderRequest.StatusId,
            PromoCode = orderRequest.PromoCode,
            CreatedAt = DateTime.UtcNow,
            UpdatedAt = DateTime.UtcNow
        };
        
        var createdOrder = await _orders.Add(newOrder);
    
        if (createdOrder.Id == 0)
        {
            return new Order();
        }
    
        var orderItems = orderRequest.OrderItems.Select(item => new OrderItem
        {
            OrderId = createdOrder.Id,
            ProductId = item.ProductId,
            VariantId = item.VariantId,
            Quantity = item.Quantity,
            UnitPrice = item.UnitPrice,
            TotalPrice = item.TotalPrice,
            SizeName = item.SizeName,
            ColorName = item.ColorName,
            ColorHex = item.ColorHex
        }).ToList();
        
        if (orderItems.Any())
        {
            bool itemsAdded = await _orders.AddOrderItems(orderItems);
    
            if (!itemsAdded)
            {
                Console.WriteLine($"ERROR: Failed to add OrderItems for OrderId: {createdOrder.Id}");
            }
            else
            {
                await SendOrderConfirmationEmail(createdOrder, orderItems);
            }
        }
        else
        {
            Console.WriteLine("No OrderItems to insert.");
        }
    
        return createdOrder;
    }

    public async Task<Boolean> Cancel(Guid orderId)
    {
        return await _orders.Cancel(orderId);
    }

    public async Task<bool> ChangeOrderStatus(int orderId, int statusId)
    {
        return await _orders.ChangeOrderStatus(orderId, statusId);
    }

    public async Task<List<Order>> GetUsersOrders(int userId, int pageSize, int pageIndex)
    {
        User user = await _users.GetById(userId);

        if (user.Id == 0)
        {
            Console.WriteLine("User not found");
            return [];
        }

        return await _orders.GetUsersOrders(userId, pageSize, pageIndex);
    }
    
    private async Task SendOrderConfirmationEmail(Order order, List<OrderItem> orderItems)
    {
        try
        {
            var user = await _users.GetById(order.UserId);
            if (user != null && !string.IsNullOrEmpty(user.Email))
            {
                var userName = $"{order.FirstName} {order.LastName}";
                bool emailSent = await _emailService.SendOrderConfirmationAsync(
                    user.Email, 
                    userName, 
                    order, 
                    orderItems
                );

                if (emailSent)
                {
                    Console.WriteLine($"Order confirmation email sent to {user.Email}");
                }
                else
                {
                    Console.WriteLine($"Failed to send email to {user.Email}");
                }
            }
            else
            {
                Console.WriteLine("User email not found");
            }
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error sending order confirmation email: {ex.Message}");
        }
    }
    
    public async Task<OrderDetailsResponse> GetOrderDetails(int orderId)
    {
        var order = await _orders.GetOrderById(orderId);
        if (order == null || order.Id == 0)
            return new OrderDetailsResponse();

        var orderItems = await _orders.GetOrderItemsByOrderId(orderId);

        var response = new OrderDetailsResponse
        {
            Id = order.Id,
            UserId = order.UserId,
            OrdersNumber = order.OrdersNumber,
            TotalAmount = order.TotalAmount,
            Country = order.Country,
            FirstName = order.FirstName,
            LastName = order.LastName,
            Company = order.Company,
            DeliveryOption = order.DeliveryOption,
            Address = order.Address,
            Appartment = order.Appartment,
            PostalCode = order.PostalCode,
            City = order.City,
            Phone = order.Phone,
            TaxAmout = order.TaxAmout,
            ShippingAmount = order.ShippingAmount,
            DiscountAmount = order.DiscountAmount,
            FinalAmount = order.FinalAmount,
            StatusId = order.StatusId,
            PromoCode = order.PromoCode,
            CreatedAt = order.CreatedAt,
            UpdatedAt = order.UpdatedAt,
            OrderItems = new List<OrderItemResponse>()
        };

        foreach (var item in orderItems)
        {
            var product = await _orders.GetProductById(item.Id);
            response.OrderItems.Add(new OrderItemResponse
            {
                Id = item.Id,
                OrderId = item.OrderId,
                ProductId = item.ProductId,
                VariantId = item.VariantId,
                Quantity = item.Quantity,
                UnitPrice = item.UnitPrice,
                TotalPrice = item.TotalPrice,
                SizeName = item.SizeName,
                ColorName = item.ColorName,
                ColorHex = item.ColorHex,
                ProductName = product?.Name,
                ProductImage = product?.PhotoUrl ?? "/api/placeholder/80/80"
            });
        }

        return response;
    }
}
