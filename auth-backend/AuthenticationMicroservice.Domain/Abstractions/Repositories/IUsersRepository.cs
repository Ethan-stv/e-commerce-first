using AuthenticationMicroservice.Contracts.DTOs;
using AuthenticationMicroservice.Domain.Models;

namespace AuthenticationMicroservice.Domain.Abstractions.Repositories;

public interface IUsersRepository
{
    Task<User> GetByIdAsync(int id);
    Task<User> GetByEmailAsync(string email);
    Task<User> AddAsync(string email, string password, string salt, int roleId);
    Task<RefreshToken> AddRefreshTokenAsync(RefreshToken refreshToken);
    Task<RefreshToken> GetRefreshTokenByToken(string token);
    Task<bool> RemoveOldRefreshToken(string token);
    Task<bool> RemoveUsersRefreshTokens(int userId);
    Task<bool> AddTokenToBlacklistAsync(string token, DateTime expiresAt);
    Task<bool> IsTokenBlacklistedAsync(string token);
    Task<bool> SetEmailConfirmationTokenAsync(int userId, string token, DateTime expiresAt);
    Task<bool> ConfirmEmailAsync(string token);
    Task<User> GetUserByConfirmationTokenAsync(string token);
    Task<List<UserDto>> GetAllUsersAsync();
    Task<bool> UpdateUserRoleAsync(int userId, int newRoleId);
    Task<bool> RoleExistsAsync(int roleId);
}
