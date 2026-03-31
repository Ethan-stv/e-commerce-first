using AuthenticationMicroservice.Domain.Models;
using AuthenticationMicroservice.Contracts.DTOs;

namespace AuthenticationMicroservice.Business.Service.Abstractions;

public interface IUsersService
{
    Task<User> Register(string email, string password);
    Task<AccessAndRefreshToken> Login(string email, string password);
    Task Logout(int userId);
    Task<string> RefreshAccessToken(string refreshToken);
    Task<string> GetNewRefreshToken(int id);
    Task Logout(string accessToken);
    Task<bool> IsTokenValid(string token);
    Task<bool> ConfirmEmailAsync(string token);
    Task<bool> ResendConfirmationEmailAsync(string email);
    Task<List<UserDto>> GetAllUsersAsync();
    Task<bool> UpdateUserRoleAsync(int userId, int newRoleId);
}
