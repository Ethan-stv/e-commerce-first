using OrdersBackend.Domain.Models;

namespace OrdersBackend.Domain.Repositories;

public interface IOrdersRepository
{
    Task<Order> Add(Order order);
    Task<bool> AddOrderItems(List<OrderItem> orderItems);
    Task<Boolean> Cancel(Guid orderId);
    Task<List<Order>> GetUsersOrders(int userId, int pageSize, int pageIndex);
    Task<Boolean> ChangeOrderStatus(int orderId, int statusId);
    Task<Order?> GetOrderById(int orderId);
    Task<List<OrderItem>> GetOrderItemsByOrderId(int orderId);
    Task<Product?> GetProductById(int productId);
}
