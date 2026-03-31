namespace ProductMicroservice.Contracts.Requests;

public class UpdateProductSizeRequest
{
    public int ProductId { get; set; }
    public int SizeId { get; set; }
    public int Quantity { get; set; }
}