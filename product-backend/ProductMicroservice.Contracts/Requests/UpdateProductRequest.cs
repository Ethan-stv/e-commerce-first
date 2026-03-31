using System.Text.Json.Serialization;
using Microsoft.AspNetCore.Http;

namespace ProductMicroservice.Contracts.Requests;

public class UpdateProductRequest
{
    public int Id { get; set; }
    public string Name { get; set; } = null!;
    public string? Description { get; set; }
    public int CategoryId { get; set; }
    public decimal Price { get; set; }
    [JsonIgnore]
    public IFormFile? Photo { get; set; }
    public string? PhotoUrl { get; set; }
}