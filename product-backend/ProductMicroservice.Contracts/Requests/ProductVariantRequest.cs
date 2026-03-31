namespace ProductMicroservice.Contracts.Requests;

public class ProductVariantRequest
{
    public int? SizeId { get; set; }
    public int? ColorId { get; set; }
    public int Quantity { get; set; }
    public string? SKU { get; set; }
}