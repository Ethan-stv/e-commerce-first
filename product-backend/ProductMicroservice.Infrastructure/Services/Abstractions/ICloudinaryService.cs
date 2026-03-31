using Microsoft.AspNetCore.Http;

namespace ProductMicroservice.Infrastructure.Services.Abstractions;

public interface ICloudinaryService
{
    Task<string> UploadImageAsync(IFormFile file);
    Task DeleteImageAsync(string imageUrl);
}