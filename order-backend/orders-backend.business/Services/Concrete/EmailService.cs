using System.Net;
using System.Net.Mail;
using Microsoft.Extensions.Options;
using OrdersBackend.Business.Services.Abstractions;
using OrdersBackend.Domain.Models;

namespace OrdersBackend.Business.Services.Concrete;

public class EmailService : IEmailService
{
    private readonly EmailSettings _emailSettings;

    public EmailService(IOptions<EmailSettings> emailSettings)
    {
        _emailSettings = emailSettings.Value;
    }
    
    public async Task<bool> SendOrderConfirmationAsync(string toEmail, string userName, Order order, List<OrderItem> orderItems)
    {
        try
        {
            using var smtpClient = new SmtpClient(_emailSettings.SmtpServer, _emailSettings.Port)
            {
                EnableSsl = true,
                Credentials = new NetworkCredential(_emailSettings.SenderEmail, _emailSettings.Password)
            };

            var mailMessage = new MailMessage
            {
                From = new MailAddress(_emailSettings.SenderEmail, _emailSettings.SenderName),
                Subject = $"Order Confirmation - #{order.OrdersNumber}",
                Body = BuildOrderConfirmationEmail(userName, order, orderItems),
                IsBodyHtml = true
            };

            mailMessage.To.Add(toEmail);

            await smtpClient.SendMailAsync(mailMessage);
            return true;
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Error sending email: {ex.Message}");
            return false;
        }
    }
    
    private string BuildOrderConfirmationEmail(string userName, Order order, List<OrderItem> orderItems)
    {
        return $@"
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body {{ font-family: Arial, sans-serif; line-height: 1.6; color: #333; }}
                    .container {{ max-width: 600px; margin: 0 auto; padding: 20px; }}
                    .header {{ background: #4CAF50; color: white; padding: 20px; text-align: center; }}
                    .order-info {{ background: #f9f9f9; padding: 15px; margin: 20px 0; }}
                    .order-items {{ width: 100%; border-collapse: collapse; margin: 20px 0; }}
                    .order-items th, .order-items td {{ border: 1px solid #ddd; padding: 12px; text-align: left; }}
                    .order-items th {{ background: #f2f2f2; }}
                    .total {{ font-weight: bold; font-size: 1.1em; }}
                    .footer {{ text-align: center; margin-top: 30px; color: #666; }}
                </style>
            </head>
            <body>
                <div class='container'>
                    <div class='header'>
                        <h1>Thank You for Your Order!</h1>
                    </div>
                    
                    <p>Dear {userName},</p>
                    <p>Your order has been confirmed and is being processed. Here are your order details:</p>
                    
                    <div class='order-info'>
                        <h3>Order Information</h3>
                        <p><strong>Order Number:</strong> #{order.OrdersNumber}</p>
                        <p><strong>Order Date:</strong> {order.CreatedAt:MMMM dd, yyyy}</p>
                        <p><strong>Status:</strong> {GetStatusName(order.StatusId)}</p>
                    </div>
            
                    <h3>Order Items</h3>
                    <table class='order-items'>
                        <thead>
                            <tr>
                                <th>Product</th>
                                <th>Size</th>
                                <th>Color</th>
                                <th>Quantity</th>
                                <th>Price</th>
                                <th>Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {string.Join("", orderItems.Select(item => $@"
                            <tr>
                                <td>{item.ProductId}</td>
                                <td>{item.SizeName ?? "N/A"}</td>
                                <td>{item.ColorName ?? "N/A"}</td>
                                <td>{item.Quantity}</td>
                                <td>${item.UnitPrice:F2}</td>
                                <td>${item.TotalPrice:F2}</td>
                            </tr>"))}
                        </tbody>
                    </table>
            
                    <div class='order-info'>
                        <h3>Order Summary</h3>
                        <p><strong>Subtotal:</strong> ${order.TotalAmount:F2}</p>
                        <p><strong>Tax:</strong> ${order.TaxAmout:F2}</p>
                        <p><strong>Shipping:</strong> ${order.ShippingAmount:F2}</p>
                        <p><strong>Discount:</strong> ${order.DiscountAmount:F2}</p>
                        <p class='total'><strong>Total Amount:</strong> ${order.FinalAmount:F2}</p>
                    </div>
            
                    <div class='order-info'>
                        <h3>Shipping Address</h3>
                        <p>{order.FirstName} {order.LastName}</p>
                        <p>{order.Address}</p>
                        <p>{order.City}, {order.PostalCode}, {order.Country}</p>
                        <p>Phone: {order.Phone}</p>
                    </div>
            
                    <div class='footer'>
                        <p>If you have any questions, please contact our support team.</p>
                        <p>Thank you for shopping with us!</p>
                        <p><strong>Shopco Team</strong></p>
                    </div>
                </div>
            </body>
        </html>";
    }

    private string GetStatusName(int statusId)
    {
        return statusId switch
        {
            1 => "Pending",
            2 => "Processing", 
            3 => "Shipped",
            4 => "Delivered",
            5 => "Cancelled",
            6 => "Refunded",
            _ => "Unknown"
        };
    }
}