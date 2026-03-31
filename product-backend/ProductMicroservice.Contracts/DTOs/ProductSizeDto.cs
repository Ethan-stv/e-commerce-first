using System.Text.Json.Serialization;

namespace ProductMicroservice.Contracts.DTOs;

public class ProductSizeDto
{
    public int SizeId { get; set; }
    public string SizeName { get; set; } = null!;
    public int Quantity { get; set; }
}