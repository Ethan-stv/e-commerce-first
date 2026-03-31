namespace ProductMicroservice.Contracts.Requests;

public class BuyProductRequest
{
    public int ProductId { get; set; }
    public decimal Money { get; set; }
}