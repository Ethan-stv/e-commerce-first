using System.Text.Json;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Npgsql;
using ProductMicroservice.Contracts.DTOs;
using ProductMicroservice.Contracts.Requests;
using ProductMicroservice.DataAccess.Helpers;
using ProductMicroservice.Domain.Abstractions.Repositories;
using ProductMicroservice.Infrastructure.Services.Abstractions;

namespace ProductMicroservice.DataAccess.Repositories;

public class ProductRatingRepository : IProductRatingRepository
{
    private readonly IServiceProvider _provider;
    private readonly ILogger<ProductRatingRepository> _logger;

    public ProductRatingRepository(
        IServiceProvider provider, 
        ILogger<ProductRatingRepository> logger)
    {
        _provider = provider;
        _logger = logger;
    }
    
    public async Task<ProductRatingDto> AddRatingAsync(CreateProductRatingRequest request, int userId)
    {
        try
        {
            await using var connection = _provider.GetRequiredService<NpgsqlConnection>();
            await connection.OpenAsync();

            string sql = @"INSERT INTO ""ProductRatings"" (""ProductId"", ""UserId"", ""UserName"", ""Rating"", ""ReviewText"")
                            VALUES (@ProductId, @UserId, @UserName, @Rating, @ReviewText)
                            RETURNING 
                                ""Id"",
                                ""ProductId"",
                                ""UserId"",
                                ""UserName"",
                                ""Rating"",
                                ""ReviewText"",
                                ""CreatedAt""
                            ";
            
            await using var command = new NpgsqlCommand(sql, connection);
            command.Parameters.AddWithValue("ProductId", request.ProductId);
            command.Parameters.AddWithValue("UserId", userId);
            command.Parameters.AddWithValue("UserName", request.UserName);
            command.Parameters.AddWithValue("Rating", request.Rating);
            command.Parameters.AddWithValue("ReviewText", request.ReviewText ?? (object)DBNull.Value);
            
            await using var reader = await command.ExecuteReaderAsync();

            if (await reader.ReadAsync())
            {
                var rating = new ProductRatingDto
                {
                    Id = reader.GetInt32(0),
                    ProductId = reader.GetInt32(1),
                    UserId = reader.GetInt32(2),
                    UserName = reader.GetString(3),
                    Rating = reader.GetInt32(4),
                    ReviewText = reader.IsDBNull(5) ? null : reader.GetString(5),
                    CreatedAt = reader.GetDateTime(6)
                };
                
                _logger.LogInformation("Added rating with ID {RatingId} for product {ProductId}", rating.Id, rating.ProductId);
                return rating;
            }
            throw new InvalidOperationException("Failed to add product rating");
        }
        catch (Exception e)
        {
            _logger.LogError(e, "Error adding product rating");
            throw;
        }
    }

    public async Task<IEnumerable<ProductRatingDto>> GetRatingsByProductIdAsync(int productId)
    {
        var ratings = new List<ProductRatingDto>();
        
        try
        {
            await using var connection = _provider.GetRequiredService<NpgsqlConnection>();
            await connection.OpenAsync();

            string sql = SqlLoader.Load("ProductRating/GetProductRatings.sql");
            
            await using var command = new NpgsqlCommand(sql, connection);
            command.Parameters.AddWithValue("ProductId", productId);
            
            await using var reader = await command.ExecuteReaderAsync();
            
            while (await reader.ReadAsync())
            {
                var rating = new ProductRatingDto
                {
                    Id = reader.GetInt32(0),
                    ProductId = reader.GetInt32(1),
                    UserId = reader.GetInt32(2),
                    UserName = reader.GetString(3),
                    Rating = reader.GetInt32(4),
                    ReviewText = reader.IsDBNull(5) ? null : reader.GetString(5),
                    CreatedAt = reader.GetDateTime(6)
                };
                
                ratings.Add(rating);
            }

            _logger.LogDebug("Retrieved {Count} ratings for product {ProductId}", ratings.Count, productId);
            return ratings;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error retrieving product ratings");
            throw;
        }
    }

    public async Task<decimal> GetAverageRatingByProductIdAsync(int productId)
    {
        try
        {
            await using var connection = _provider.GetRequiredService<NpgsqlConnection>();
            await connection.OpenAsync();

            string sql = SqlLoader.Load("ProductRating/GetAverageProductRating.sql");
            
            await using var command = new NpgsqlCommand(sql, connection);
            command.Parameters.AddWithValue("ProductId", productId);
            
            var result = await command.ExecuteScalarAsync();
            
            if (result != null && result != DBNull.Value)
            {
                var average = Convert.ToDecimal(result);
                _logger.LogDebug("Retrieved average rating {Average} for product {ProductId}", average, productId);
                return average;
            }
            
            return 0;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error retrieving average product rating");
            throw;
        }
    }

    public async Task<ProductDto> GetProductWithRatingsAsync(int productId)
    {
        try
        {
            await using var connection = _provider.GetRequiredService<NpgsqlConnection>();
            await connection.OpenAsync();

            string sql = SqlLoader.Load("ProductRating/GetProductById.sql");
        
            await using var command = new NpgsqlCommand(sql, connection);
            command.Parameters.AddWithValue("Id", productId);

            await using var reader = await command.ExecuteReaderAsync();

            if (await reader.ReadAsync())
            {
                var sizesJson = reader.IsDBNull(8) ? "[]" : reader.GetString(8);
                var ratingsJson = reader.IsDBNull(10) ? "[]" : reader.GetString(10);
            
                var product = new ProductDto
                {
                    Id = reader.GetInt32(0),
                    Name = reader.GetString(1),
                    Description = reader.IsDBNull(2) ? null : reader.GetString(2),
                    Category = reader.IsDBNull(3) ? null : reader.GetString(3),
                    Price = reader.GetDecimal(4),
                    PhotoUrl = reader.IsDBNull(5) ? null : reader.GetString(5),
                    CreatedAt = reader.GetDateTime(6),
                    UpdatedAt = reader.GetDateTime(7),
                    AverageRating = reader.GetDecimal(9),
                    Ratings = JsonSerializer.Deserialize<List<ProductRatingDto>>(ratingsJson) ?? new List<ProductRatingDto>()
                };

                _logger.LogDebug("Retrieved product with ID {ProductId} including ratings", productId);
                return product;
            }

            return null;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error retrieving product with ratings");
            throw;
        }
    }
}