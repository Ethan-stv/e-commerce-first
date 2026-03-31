namespace ProductMicroservice.Contracts.Requests;

public class UpdateProductVariantRequest
{
    public int VariantId { get; set; }
    public int Quantity { get; set; }
    public string? Sku { get; set; }
}