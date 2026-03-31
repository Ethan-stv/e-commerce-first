using System.Net.Http.Json;
using ProductMicroservice.Contracts.DTOs;
using ProductMicroservice.Infrastructure.Services.Abstractions;

namespace ProductMicroservice.Infrastructure.Services.Concrete;

public class AuthServiceClient : IAuthServiceClient
{
    private readonly HttpClient _httpClient;
    
    public AuthServiceClient(HttpClient httpClient)
    {
        _httpClient = httpClient;
    }

    public async Task<UserDto> GetUserByIdAsync(int userId)
    {
        try
        {
            return await _httpClient.GetFromJsonAsync<UserDto>($"/api/users/{userId}") 
                   ?? throw new Exception("User not found");
        }
        catch
        {
            return new UserDto { Id = userId, Email = "unknown" };
        }
    }
}