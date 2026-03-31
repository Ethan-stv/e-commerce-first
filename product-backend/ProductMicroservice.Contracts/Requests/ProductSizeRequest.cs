using System.Text.Json.Serialization;

namespace ProductMicroservice.Contracts.Requests;

public class ProductSizeRequest
{
    [JsonPropertyName("sizeId")]
    public int SizeId { get; set; }
    [JsonPropertyName("quantity")]
    public int Quantity { get; set; }
}