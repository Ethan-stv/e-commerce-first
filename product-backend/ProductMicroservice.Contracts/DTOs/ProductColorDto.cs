namespace ProductMicroservice.Contracts.DTOs;

public class ProductColorDto
{
    public int ColorId { get; set; }
    public string ColorName { get; set; } = null!;
    public string HexCode { get; set; } = null!;
}