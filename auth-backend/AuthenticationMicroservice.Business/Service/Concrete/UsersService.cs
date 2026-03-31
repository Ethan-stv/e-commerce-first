using System.IdentityModel.Tokens.Jwt;
using System.Security.Cryptography;
using AuthenticationMicroservice.Business.Service.Abstractions;
using AuthenticationMicroservice.Domain.Abstractions.Repositories;
using AuthenticationMicroservice.Domain.Models;
using AuthenticationMicroservice.Infrastructure.Services.Abstractions;
using AuthenticationMicroservice.Infrastructure.Services.Concrete;
using AuthenticationMicroservice.Contracts.DTOs;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using Serilog;

namespace AuthenticationMicroservice.Business.Service.Concrete;

public class UsersService : IUsersService
{
    private readonly IUsersRepository _usersRepository;
    private readonly ITokenGenerator _tokenGenerator;
    private readonly IEmailService _emailService;
    private readonly IConfiguration _configuration;
    private readonly ILogger<UsersService> _logger;

    public UsersService(
        IUsersRepository usersRepository, 
        ITokenGenerator tokenGenerator,
        IEmailService emailService,
        IConfiguration configuration,
        ILogger<UsersService> logger)
    {
        _usersRepository = usersRepository;
        _tokenGenerator = tokenGenerator;
        _emailService = emailService;
        _configuration = configuration;
        _logger = logger;
    }

    public async Task<AccessAndRefreshToken> Login(string email, string password)
    {
        User user = await _usersRepository.GetByEmailAsync(email);

        if (user.Id == 0)
            return new AccessAndRefreshToken();

        if (await Hasher.HashAsync($"{password}{user.Salt}") == user.PasswordHash)
        {
            string refreshToken = _tokenGenerator.GenerateRefreshToken();

            await _usersRepository.AddRefreshTokenAsync(
                new RefreshToken
                {
                    Token = refreshToken,
                    ExpiresAt = DateTime.UtcNow + TimeSpan.FromDays(3),
                    UserId = user.Id,
                }
            );

            return new AccessAndRefreshToken
            {
                AccessToken = _tokenGenerator.GenerateAccessToken(user),
                RefreshToken = refreshToken
            };
        }

        return new AccessAndRefreshToken();
    }

    public async Task<User> Register(string email, string password)
    {
        string salt = Guid.NewGuid().ToString();

        string hashedPassword = await Hasher.HashAsync($"{password}{salt}");

        User user = await _usersRepository.AddAsync(email, hashedPassword, salt, 1);

        return user;
    }

    public async Task<string> RefreshAccessToken(string token)
    {
        RefreshToken refreshToken = await _usersRepository.GetRefreshTokenByToken(token);

        if (refreshToken.ExpiresAt < DateTime.Now)
        {
            return string.Empty;
        }

        User user = await _usersRepository.GetByIdAsync(refreshToken.UserId);

        if (user.Id == 0)
        {
            return string.Empty;
        }

        return _tokenGenerator.GenerateAccessToken(user);
    }

    public async Task Logout(int userId)
    {
        await _usersRepository.RemoveUsersRefreshTokens(userId);

        Log.Information($"User With Id {userId} Was Logout");
    }

    public async Task<string> GetNewRefreshToken(int id)
    {
        bool result = await _usersRepository.RemoveUsersRefreshTokens(id);

        if (!result)
        {
            Log.Information("Something Went Wrong At Deleting Users All Old Refresh Tokens");

            return string.Empty;
        }

        string refreshToken = _tokenGenerator.GenerateRefreshToken();

        Log.Information($"New Refresh Token Is {refreshToken}");

        return refreshToken;
    }
    
    public async Task Logout(string accessToken)
    {
        var handler = new JwtSecurityTokenHandler();
        var jwtToken = handler.ReadJwtToken(accessToken);
        var expiresAt = jwtToken.ValidTo;
        var userId = int.Parse(jwtToken.Claims.First(c => c.Type == "id").Value);

        await _usersRepository.AddTokenToBlacklistAsync(accessToken, expiresAt);
        
        await _usersRepository.RemoveUsersRefreshTokens(userId);

        Log.Information($"User With Id {userId} was logged out");
    }

    public async Task<bool> IsTokenValid(string token)
    {
        return !await _usersRepository.IsTokenBlacklistedAsync(token);
    }

    public async Task<bool> ConfirmEmailAsync(string token)
    {
        _logger.LogInformation($"ConfirmEmailAsync called with token: {token}");
    
        var user = await _usersRepository.GetUserByConfirmationTokenAsync(token);
    
        _logger.LogInformation($"User found: {user != null}, User ID: {user?.Id}, Email: {user?.Email}");
    
        if (user == null)
        {
            _logger.LogWarning("User not found for token");
            return false;
        }
    
        if (user.IsEmailConfirmed)
        {
            _logger.LogWarning($"User {user.Email} is already confirmed");
            return false;
        }

        if (user.EmailConfirmationTokenExpires.HasValue)
        {
            _logger.LogInformation($"Token expires at: {user.EmailConfirmationTokenExpires}, Current time: {DateTime.UtcNow}");
        
            if (user.EmailConfirmationTokenExpires < DateTime.UtcNow)
            {
                _logger.LogWarning("Token expired");
                return false;
            }
        }

        bool result = await _usersRepository.ConfirmEmailAsync(token);
        _logger.LogInformation($"Repository ConfirmEmailAsync result: {result}");
    
        return result;
    }

    public async Task<bool> ResendConfirmationEmailAsync(string email)
    {
        var user = await _usersRepository.GetByEmailAsync(email);
    
        if (user.Id == 0 || user.IsEmailConfirmed)
            return false;

        string confirmationToken = GenerateConfirmationToken();
        DateTime expiresAt = DateTime.UtcNow.AddHours(24);
    
        await _usersRepository.SetEmailConfirmationTokenAsync(user.Id, confirmationToken, expiresAt);
    
        await _emailService.SendEmailConfirmationAsync(email, confirmationToken);
    
        return true;
    }
    
    public async Task<List<UserDto>> GetAllUsersAsync()
    {
        try
        {
            return await _usersRepository.GetAllUsersAsync();
        }
        catch (Exception ex)
        {
            _logger.LogError($"Error in GetAllUsersAsync: {ex.Message}");
            return new List<UserDto>();
        }
    }

    public async Task<bool> UpdateUserRoleAsync(int userId, int newRoleId)
    {
        try
        {
            var user = await _usersRepository.GetByIdAsync(userId);
            if (user.Id == 0)
            {
                _logger.LogWarning($"User with id {userId} not found");
                return false;
            }

            var roleExists = await _usersRepository.RoleExistsAsync(newRoleId);
            if (!roleExists)
            {
                _logger.LogWarning($"Role with id {newRoleId} not found");
                return false;
            }

            return await _usersRepository.UpdateUserRoleAsync(userId, newRoleId);
        }
        catch (Exception ex)
        {
            _logger.LogError($"Error in UpdateUserRoleAsync: {ex.Message}");
            return false;
        }
    }
    
    private string GenerateConfirmationToken()
    {
        return Convert.ToBase64String(RandomNumberGenerator.GetBytes(32))
            .Replace("+", "-")
            .Replace("/", "_")
            .Replace("=", "");
    } 
}
