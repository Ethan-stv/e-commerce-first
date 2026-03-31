using System.Text.Json.Serialization;

namespace ProductMicroservice.Contracts.Requests;

public class CreateSiteRatingRequest
{
    [JsonPropertyName("userName")]
    public string UserName { get; set; }
    public int Rating { get; set; }
    public string? ReviewText { get; set; }
}