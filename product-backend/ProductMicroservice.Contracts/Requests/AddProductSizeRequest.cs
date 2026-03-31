namespace ProductMicroservice.Contracts.Requests;

public class AddProductSizeRequest
{
    public int ProductId { get; set; }
    public int SizeId { get; set; }
    public int Quantity { get; set; }
}