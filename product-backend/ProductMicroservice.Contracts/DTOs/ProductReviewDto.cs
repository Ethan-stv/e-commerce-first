namespace ProductMicroservice.Contracts.DTOs;

public class ProductReviewDto
{
    public int Id { get; set; }
    public int UserId { get; set; }
    public int Rating { get; set; }
    public string? ReviewText { get; set; }
    public DateTime CreatedAt { get; set; }
}