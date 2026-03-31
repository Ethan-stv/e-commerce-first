namespace OrdersBackend.Domain.Models;

public class ProductVariant
{
    public int Id { get; set; }
    public int ProductId { get; set; }
    public int? SizeId { get; set; }
    public string? SizeName { get; set; }
    public int? ColorId { get; set; }
    public string? ColorName { get; set; }
    public string? ColorHex { get; set; }
    public int Quantity { get; set; }
    public string? SKU { get; set; }
}