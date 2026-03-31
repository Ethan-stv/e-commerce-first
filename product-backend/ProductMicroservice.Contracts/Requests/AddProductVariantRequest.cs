namespace ProductMicroservice.Contracts.Requests;

public class AddProductVariantRequest
{
    public int ProductId { get; set; }
    public string? SizeName { get; set; }
    public string? ColorName { get; set; }
    public int Quantity { get; set; }
    public string? Sku { get; set; }
}