namespace orders_backend.contracts.Responses;

public class OrderItemResponse
{
    public int Id { get; set; }
    public int OrderId { get; set; }
    public string? ProductId { get; set; }
    public int? VariantId { get; set; }
    public int Quantity { get; set; }
    public decimal UnitPrice { get; set; }
    public decimal TotalPrice { get; set; }
    public string? SizeName { get; set; }
    public string? ColorName { get; set; }
    public string? ColorHex { get; set; }

    public string? ProductName { get; set; }
    public string? ProductImage { get; set; }
}