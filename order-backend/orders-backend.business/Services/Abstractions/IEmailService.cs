using OrdersBackend.Domain.Models;

namespace OrdersBackend.Business.Services.Abstractions;

public interface IEmailService
{
    Task<bool> SendOrderConfirmationAsync(string toEmail, string userName, Order order, List<OrderItem> orderItems);
}