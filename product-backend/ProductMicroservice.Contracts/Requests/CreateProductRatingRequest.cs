namespace ProductMicroservice.Contracts.Requests;

public class CreateProductRatingRequest
{
    public int ProductId { get; set; }
    public string UserName { get; set; } = null!;
    public int Rating { get; set; }
    public string? ReviewText { get; set; }
}