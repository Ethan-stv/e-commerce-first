namespace orders_backend.contracts.Responses;

public class OrderDetailsResponse
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public string OrdersNumber { get; set; } = string.Empty;
    public decimal TotalAmount { get; set; }
    public string Country { get; set; } = string.Empty;
    public string FirstName { get; set; } = string.Empty;
    public string LastName { get; set; } = string.Empty;
    public string Company { get; set; } = string.Empty;
    public string DeliveryOption { get; set; } = string.Empty;
    public string Address { get; set; } = string.Empty;
    public string Appartment { get; set; } = string.Empty;
    public string PostalCode { get; set; } = string.Empty;
    public string City { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public decimal TaxAmout { get; set; }
    public decimal ShippingAmount { get; set; }
    public decimal DiscountAmount { get; set; }
    public decimal FinalAmount { get; set; }
    public int StatusId { get; set; }
    public string PromoCode { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
    public DateTime UpdatedAt { get; set; }

    public List<OrderItemResponse> OrderItems { get; set; } = new();
}