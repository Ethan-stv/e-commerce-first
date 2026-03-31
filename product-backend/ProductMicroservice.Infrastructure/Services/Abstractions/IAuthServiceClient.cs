using ProductMicroservice.Contracts.DTOs;

namespace ProductMicroservice.Infrastructure.Services.Abstractions;

public interface IAuthServiceClient
{
    Task<UserDto> GetUserByIdAsync(int userId);
}