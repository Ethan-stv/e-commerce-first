using Npgsql;
using ProductMicroservice.Contracts.DTOs;
using ProductMicroservice.Contracts.Requests;
using ProductMicroservice.DataAccess.Helpers;
using ProductMicroservice.Domain.Abstractions.Repositories;
using Microsoft.Extensions.DependencyInjection;
using Serilog;

namespace ProductMicroservice.DataAccess.Repositories;

public class SiteRatingRepository : ISiteRatingRepository
{
    private readonly IServiceProvider _provider;

    public SiteRatingRepository(IServiceProvider provider)
    {
        _provider = provider;
    }

    public async Task<SiteRatingDto> AddAsync(CreateSiteRatingRequest request, int userId)
    {
        await using var connection = _provider.GetRequiredService<NpgsqlConnection>();
        await connection.OpenAsync();

        string sql = SqlLoader.Load("SiteRating/AddSiteRating.sql");
    
        await using var command = new NpgsqlCommand(sql, connection);
        command.Parameters.AddWithValue("UserId", userId);
        command.Parameters.AddWithValue("UserName", request.UserName);
        command.Parameters.AddWithValue("Rating", request.Rating);
        command.Parameters.AddWithValue("ReviewText", request.ReviewText ?? (object)DBNull.Value);

        await using var reader = await command.ExecuteReaderAsync();
    
        if (await reader.ReadAsync())
        {
            return new SiteRatingDto
            {
                Id = reader.GetInt32(0),
                UserId = reader.GetInt32(1),
                UserName = reader.GetString(2),
                Rating = reader.GetInt32(3),
                ReviewText = reader.IsDBNull(4) ? null : reader.GetString(4),
                CreatedAt = reader.GetDateTime(5)
            };
        }

        throw new InvalidOperationException("Failed to add site rating");
    }

    public async Task<IEnumerable<SiteRatingDto>> GetAllAsync()
    {
        var ratings = new List<SiteRatingDto>();
        
        try
        {
            await using var connection = _provider.GetRequiredService<NpgsqlConnection>();
            await connection.OpenAsync();

            string sql = SqlLoader.Load("SiteRating/GetAllSiteRatings.sql");
            
            await using var command = new NpgsqlCommand(sql, connection);
            await using var reader = await command.ExecuteReaderAsync();
            
            while (await reader.ReadAsync())
            {
                ratings.Add(new SiteRatingDto
                {
                    Id = reader.GetInt32(0),
                    UserId = reader.GetInt32(1),
                    UserName = reader.GetString(2),
                    Rating = reader.GetInt32(3),
                    ReviewText = reader.IsDBNull(4) ? null : reader.GetString(4),
                    CreatedAt = reader.GetDateTime(5)
                });
            }
        }
        catch (Exception ex)
        {
            Log.Error(ex, "Error in SiteRatingRepository.GetAllAsync");
            throw;
        }

        return ratings;
    }

    public async Task<decimal> GetAverageAsync()
    {
        try
        {
            await using var connection = _provider.GetRequiredService<NpgsqlConnection>();
            await connection.OpenAsync();

            string sql = SqlLoader.Load("SiteRating/GetAverageSiteRating.sql");
            
            await using var command = new NpgsqlCommand(sql, connection);
            var result = await command.ExecuteScalarAsync();
            
            if (result != null && result != DBNull.Value)
            {
                return Convert.ToDecimal(result);
            }
            
            return 0;
        }
        catch (Exception ex)
        {
            Log.Error(ex, "Error in SiteRatingRepository.GetAverageAsync");
            throw;
        }
    }
}