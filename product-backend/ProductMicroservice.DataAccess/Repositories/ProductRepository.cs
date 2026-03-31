using System.Text.Json;
using System.Text.Json.Serialization;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Npgsql;
using ProductMicroservice.Contracts.DTOs;
using ProductMicroservice.Contracts.Requests;
using ProductMicroservice.DataAccess.Helpers;
using ProductMicroservice.Domain.Abstractions.Repositories;
using Serilog;
using ILogger = Serilog.ILogger;

namespace ProductMicroservice.DataAccess.Repositories;

public class ProductRepository : IProductRepository
{
    private readonly IServiceProvider _provider;
    private readonly ILogger<ProductRepository> _logger;

    public ProductRepository(IServiceProvider provider, ILogger<ProductRepository> logger)
    {
        _provider = provider;
        _logger = logger;
    }

    public async Task<ProductDto> GetByIdAsync(int id)
    {
        try
        {
            await using var connection = _provider.GetRequiredService<NpgsqlConnection>();
            await connection.OpenAsync();

            const string query = "SELECT * FROM fn_GetProductById(@Id)";

            await using var command = new NpgsqlCommand(query, connection);
            command.Parameters.AddWithValue("Id", id);

            await using var reader = await command.ExecuteReaderAsync();

            if (await reader.ReadAsync())
            {
                var variantsJson = reader.IsDBNull(8) ? "[]" : reader.GetString(8);
                var ratingsJson = reader.IsDBNull(9) ? "[]" : reader.GetString(9);

                Console.WriteLine($"GetById - Variants JSON: {variantsJson}");

                var variants = new List<ProductVariantDto>();
                var ratings = new List<ProductRatingDto>();

                try
                {
                    if (!string.IsNullOrEmpty(variantsJson) && variantsJson != "[]")
                    {
                        variants = JsonSerializer.Deserialize<List<ProductVariantDto>>(variantsJson, new JsonSerializerOptions
                        {
                            PropertyNamingPolicy = JsonNamingPolicy.CamelCase
                        }) ?? new List<ProductVariantDto>();
                    }

                    if (!string.IsNullOrEmpty(ratingsJson) && ratingsJson != "[]")
                    {
                        ratings = JsonSerializer.Deserialize<List<ProductRatingDto>>(ratingsJson, new JsonSerializerOptions
                        {
                            PropertyNamingPolicy = JsonNamingPolicy.CamelCase
                        }) ?? new List<ProductRatingDto>();
                    }
                }
                catch (JsonException ex)
                {
                    _logger.LogWarning(ex, "Failed to deserialize JSON: Variants={Variants}, Ratings={Ratings}", variantsJson, ratingsJson);
                }

                return new ProductDto
                {
                    Id = reader.GetInt32(0),
                    Name = reader.GetString(1),
                    Description = reader.IsDBNull(2) ? null : reader.GetString(2),
                    Category = reader.IsDBNull(3) ? null : reader.GetString(3),
                    Price = reader.GetDecimal(4),
                    PhotoUrl = reader.IsDBNull(5) ? null : reader.GetString(5),
                    CreatedAt = reader.GetDateTime(6),
                    UpdatedAt = reader.GetDateTime(7),
                    Variants = variants,
                    AverageRating = reader.IsDBNull(10) ? null : reader.GetDecimal(10),
                    Ratings = ratings
                };
            }

            return null;
        }
        catch (Exception e)
        {
            _logger.LogError(e, "Error in ProductRepository::GetByIdAsync: {Message}", e.Message);
            throw;
        }
    }

    public async Task<IEnumerable<ProductDto>> GetAllAsync(int page = 1, int pageSize = 10, int? categoryId = null, string? searchTerm = null)
    {
        var products = new List<ProductDto>();

        try
        {
            await using var connection = _provider.GetRequiredService<NpgsqlConnection>();
            await connection.OpenAsync();

            const string query = "SELECT * FROM fn_GetProductsPaginated(@Page, @PageSize, @CategoryId, @SearchTerm)";

            await using var command = new NpgsqlCommand(query, connection);
            command.Parameters.AddWithValue("Page", page);
            command.Parameters.AddWithValue("PageSize", pageSize);
            command.Parameters.AddWithValue("CategoryId", categoryId ?? (object)DBNull.Value);
            command.Parameters.AddWithValue("SearchTerm", searchTerm ?? (object)DBNull.Value);

            await using var reader = await command.ExecuteReaderAsync();

            while (await reader.ReadAsync())
            {
                var variantsJson = reader.IsDBNull(8) ? "[]" : reader.GetString(8);
                var ratingsJson = reader.IsDBNull(9) ? "[]" : reader.GetString(9);

                var variants = new List<ProductVariantDto>();
                var ratings = new List<ProductRatingDto>();

                try
                {
                    if (!string.IsNullOrEmpty(variantsJson) && variantsJson != "[]")
                    {
                        variants = JsonSerializer.Deserialize<List<ProductVariantDto>>(variantsJson, new JsonSerializerOptions
                        {
                            PropertyNamingPolicy = JsonNamingPolicy.CamelCase
                        }) ?? new List<ProductVariantDto>();
                    }

                    if (!string.IsNullOrEmpty(ratingsJson) && ratingsJson != "[]")
                    {
                        ratings = JsonSerializer.Deserialize<List<ProductRatingDto>>(ratingsJson, new JsonSerializerOptions
                        {
                            PropertyNamingPolicy = JsonNamingPolicy.CamelCase
                        }) ?? new List<ProductRatingDto>();
                    }
                }
                catch (JsonException ex)
                {
                    _logger.LogWarning(ex, "Failed to deserialize JSON: Variants={Variants}, Ratings={Ratings}", variantsJson, ratingsJson);
                }

                products.Add(new ProductDto
                {
                    Id = reader.GetInt32(0),
                    Name = reader.GetString(1),
                    Description = reader.IsDBNull(2) ? null : reader.GetString(2),
                    Category = reader.IsDBNull(3) ? null : reader.GetString(3),
                    Price = reader.GetDecimal(4),
                    PhotoUrl = reader.IsDBNull(5) ? null : reader.GetString(5),
                    CreatedAt = reader.GetDateTime(6),
                    UpdatedAt = reader.GetDateTime(7),
                    Variants = variants,
                    Ratings = ratings,
                    AverageRating = reader.IsDBNull(10) ? null : reader.GetDecimal(10)
                });
            }
            return products;
        }
        catch (Exception e)
        {
            _logger.LogError(e, $"Error in ProductRepository::GetAllAsync: {e.Message}");
            throw;
        }
    }

    public async Task<ProductDto> CreateAsync(CreateProductRequest product)
    {
        try
        {
            await using var connection = _provider.GetRequiredService<NpgsqlConnection>();
            await connection.OpenAsync();

            const string query = "SELECT * FROM fn_CreateProduct(@Name, @Description, @CategoryId, @Price, @PhotoUrl)";

            await using var command = new NpgsqlCommand(query, connection);
            command.Parameters.AddWithValue("Name", product.Name);
            command.Parameters.AddWithValue("Description", product.Description ?? (object)DBNull.Value);
            command.Parameters.AddWithValue("CategoryId", product.CategoryId);
            command.Parameters.AddWithValue("Price", product.Price);
            command.Parameters.AddWithValue("PhotoUrl", product.PhotoUrl ?? (object)DBNull.Value);

            await using var reader = await command.ExecuteReaderAsync();

            if (await reader.ReadAsync())
            {
                return new ProductDto
                {
                    Id = reader.GetInt32(0),
                    Name = reader.GetString(1),
                    Description = reader.IsDBNull(2) ? null : reader.GetString(2),
                    Category = reader.IsDBNull(3) ? null : reader.GetInt32(3).ToString(),
                    Price = reader.GetDecimal(4),
                    PhotoUrl = reader.IsDBNull(5) ? null : reader.GetString(5),
                    CreatedAt = reader.GetDateTime(6),
                    UpdatedAt = reader.GetDateTime(7),
                };
            }

            throw new InvalidOperationException("Product creation failed - no data returned from database");
        }
        catch (Exception e)
        {
            _logger.LogError(e, "Error in ProductRepository::CreateAsync: {Message}", e.Message);
            throw;
        }
    }
    
    public async Task<ProductVariantDto> AddVariantToProductAsync(AddProductVariantRequest request)
    {
        try
        {
            await using var connection = _provider.GetRequiredService<NpgsqlConnection>();
            await connection.OpenAsync();

            const string query = "SELECT * FROM fn_AddProductVariant(@ProductId, @SizeName, @ColorName, @Quantity, @Sku)";

            await using var command = new NpgsqlCommand(query, connection);
            command.Parameters.AddWithValue("ProductId", request.ProductId);
            command.Parameters.AddWithValue("SizeName", request.SizeName ?? (object)DBNull.Value);
            command.Parameters.AddWithValue("ColorName", request.ColorName ?? (object)DBNull.Value);
            command.Parameters.AddWithValue("Quantity", request.Quantity);
            command.Parameters.AddWithValue("Sku", request.Sku ?? (object)DBNull.Value);

            await using var reader = await command.ExecuteReaderAsync();

            if (await reader.ReadAsync())
            {
                return new ProductVariantDto
                {
                    Id = reader.GetInt32(0),
                    ProductId = reader.GetInt32(1),
                    SizeId = reader.IsDBNull(2) ? null : reader.GetInt32(2),
                    SizeName = reader.IsDBNull(3) ? null : reader.GetString(3),
                    ColorId = reader.IsDBNull(4) ? null : reader.GetInt32(4),
                    ColorName = reader.IsDBNull(5) ? null : reader.GetString(5),
                    ColorHex = reader.IsDBNull(6) ? null : reader.GetString(6),
                    Quantity = reader.GetInt32(7),
                    SKU = reader.IsDBNull(8) ? null : reader.GetString(8)
                };
            }

            throw new Exception("Failed to add variant to product");
        }
        catch (Exception e)
        {
            _logger.LogError(e, $"Error in ProductRepository::AddVariantToProductAsync: {e.Message}");
            throw;
        }
    }
    
    public async Task<bool> UpdateVariantQuantityAsync(int productId, string? sizeName, string? colorName, int quantity)
    {
        try
        {
            await using var connection = _provider.GetRequiredService<NpgsqlConnection>();
            await connection.OpenAsync();

            const string query = "SELECT * FROM fn_UpdateProductVariantQuantity(@ProductId, @SizeName, @ColorName, @Quantity)";

            await using var command = new NpgsqlCommand(query, connection);
            command.Parameters.AddWithValue("ProductId", productId);
            command.Parameters.AddWithValue("SizeName", sizeName ?? (object)DBNull.Value);
            command.Parameters.AddWithValue("ColorName", colorName ?? (object)DBNull.Value);
            command.Parameters.AddWithValue("Quantity", quantity);

            await using var reader = await command.ExecuteReaderAsync();

            if (await reader.ReadAsync())
            {
                return reader.GetBoolean(0);
            }

            return false;
        }
        catch (Exception e)
        {
            _logger.LogError(e, $"Error in ProductRepository::UpdateVariantQuantityAsync: {e.Message}");
            throw;
        }
    }
    
    public async Task<bool> DeleteVariantAsync(int variantId)
    {
        try
        {
            await using var connection = _provider.GetRequiredService<NpgsqlConnection>();
            await connection.OpenAsync();

            const string query = "SELECT * FROM fn_DeleteProductVariant(@VariantId)";

            await using var command = new NpgsqlCommand(query, connection);
            command.Parameters.AddWithValue("VariantId", variantId);

            var result = await command.ExecuteScalarAsync();
            return (bool)result;
        }
        catch (Exception e)
        {
            _logger.LogError(e, $"Error in ProductRepository::DeleteVariantAsync: {e.Message}");
            throw;
        }
    }

    public async Task<ProductDto> UpdateAsync(UpdateProductRequest product)
    {
        try
        {
            await using var connection = _provider.GetRequiredService<NpgsqlConnection>();
            await connection.OpenAsync();

            string query = SqlLoader.Load("Product/UpdateProduct.sql");

            await using var command = new NpgsqlCommand(query, connection);
            command.Parameters.AddWithValue("Id", product.Id);
            command.Parameters.AddWithValue("Name", product.Name);
            command.Parameters.AddWithValue("Description", product.Description ?? (object)DBNull.Value);
            command.Parameters.AddWithValue("CategoryId", product.CategoryId);
            command.Parameters.AddWithValue("Price", product.Price);
            command.Parameters.AddWithValue("PhotoUrl", product.PhotoUrl ?? (object)DBNull.Value);

            await using var reader = await command.ExecuteReaderAsync();

            if (await reader.ReadAsync())
            {
                var updatedProduct = new ProductDto
                {
                    Id = reader.GetInt32(0),
                    Name = reader.GetString(1),
                    Description = reader.IsDBNull(2) ? null : reader.GetString(2),
                    Category = reader.IsDBNull(3) ? null : reader.GetInt32(3).ToString(),
                    Price = reader.GetDecimal(4),
                    PhotoUrl = reader.IsDBNull(5) ? null : reader.GetString(5),
                    CreatedAt = reader.GetDateTime(6),
                    UpdatedAt = reader.GetDateTime(7),
                };

                Log.Information($"Updated product with ID: {updatedProduct.Id}");
                return updatedProduct;
            }

            return null;
        }
        catch (Exception e)
        {
            Log.Error($"Error in ProductRepository::UpdateAsync: {e.Message}");
            throw;
        }
    }

    public async Task<bool> DeleteAsync(int id)
    {
        try
        {
            await using var connection = _provider.GetRequiredService<NpgsqlConnection>();
            await connection.OpenAsync();

            string query = SqlLoader.Load("Product/DeleteProduct.sql");

            await using var command = new NpgsqlCommand(query, connection);
            command.Parameters.AddWithValue("Id", id);

            var result = await command.ExecuteScalarAsync();
            bool isDeleted = (bool)result;

            Log.Information(isDeleted
                ? $"Deleted product with ID: {id}"
                : $"Product with ID: {id} not found");

            return isDeleted;
        }
        catch (Exception e)
        {
            Log.Error($"Error in ProductRepository::DeleteAsync: {e.Message}");
            throw;
        }
    }

    public async Task<bool> RemoveProductCount(int productId, int sizeId, int colorId, int count)
    {
        try
        {
            await using NpgsqlConnection connection = _provider.GetRequiredService<NpgsqlConnection>();
            await connection.OpenAsync();

            string query = SqlLoader.Load("Product/RemoveProductCount.sql");

            await using NpgsqlCommand command = new NpgsqlCommand(query, connection);
            command.Parameters.AddWithValue("productId", productId);
            command.Parameters.AddWithValue("sizeId", sizeId);
            command.Parameters.AddWithValue("colorId", colorId);
            command.Parameters.AddWithValue("count", count);

            Log.Information($"Product With Id {productId} | Size Id {sizeId} | ColorId {colorId} Removed In Quantity Of {count}");

            await command.ExecuteNonQueryAsync();

            return true;
        }
        catch (Exception e)
        {
            Log.Error($"Something Went Wrong In ProductRepository::RemoveProductCount {e.Message}");
            return false;
        }
    }

    public async Task<bool> UpdateProductVariantQuantity(int variantId, int quantityChange)
    {
        try
        {
            await using var connection = _provider.GetRequiredService<NpgsqlConnection>();
            await connection.OpenAsync();

            const string query = @"
            UPDATE ""ProductVariants"" 
            SET ""Quantity"" = ""Quantity"" - @quantityChange
            WHERE ""Id"" = @variantId AND ""Quantity"" >= @quantityChange";

            await using var command = new NpgsqlCommand(query, connection);
            command.Parameters.AddWithValue("variantId", variantId);
            command.Parameters.AddWithValue("quantityChange", quantityChange);

            int rowsAffected = await command.ExecuteNonQueryAsync();
            return rowsAffected == 1;
        }
        catch (Exception e)
        {
            _logger.LogError(e, "Error in ProductRepository::UpdateProductVariantQuantity: {Message}", e.Message);
            return false;
        }
    }

    public async Task<bool> UpdateProductQuantity(int productId, int quantityChange)
    {
        try
        {
            await using var connection = _provider.GetRequiredService<NpgsqlConnection>();
            await connection.OpenAsync();

            const string query = @"
            UPDATE ""Products"" 
            SET ""Quantity"" = ""Quantity"" - @quantityChange
            WHERE ""Id"" = @productId AND ""Quantity"" >= @quantityChange";

            await using var command = new NpgsqlCommand(query, connection);
            command.Parameters.AddWithValue("productId", productId);
            command.Parameters.AddWithValue("quantityChange", quantityChange);

            int rowsAffected = await command.ExecuteNonQueryAsync();
            return rowsAffected == 1;
        }
        catch (Exception e)
        {
            _logger.LogError(e, "Error in ProductRepository::UpdateProductQuantity: {Message}", e.Message);
            return false;
        }
    }

    public async Task<ProductVariantDto> GetVariantByIdAsync(int variantId)
    {
        try
        {
            await using var connection = _provider.GetRequiredService<NpgsqlConnection>();
            await connection.OpenAsync();

            const string query = @"
            SELECT pv.""Id"", pv.""ProductId"", pv.""SizeId"", s.""Name"" as SizeName, 
                   pv.""ColorId"", c.""Name"" as ColorName, c.""HexCode"" as ColorHex,
                   pv.""Quantity"", pv.""SKU""
            FROM ""ProductVariants"" pv
            LEFT JOIN ""Sizes"" s ON pv.""SizeId"" = s.""Id""
            LEFT JOIN ""Colors"" c ON pv.""ColorId"" = c.""Id""
            WHERE pv.""Id"" = @variantId";

            await using var command = new NpgsqlCommand(query, connection);
            command.Parameters.AddWithValue("variantId", variantId);

            await using var reader = await command.ExecuteReaderAsync();

            if (await reader.ReadAsync())
            {
                return new ProductVariantDto
                {
                    Id = reader.GetInt32(0),
                    ProductId = reader.GetInt32(1),
                    SizeId = reader.IsDBNull(2) ? null : reader.GetInt32(2),
                    SizeName = reader.IsDBNull(3) ? null : reader.GetString(3),
                    ColorId = reader.IsDBNull(4) ? null : reader.GetInt32(4),
                    ColorName = reader.IsDBNull(5) ? null : reader.GetString(5),
                    ColorHex = reader.IsDBNull(6) ? null : reader.GetString(6),
                    Quantity = reader.GetInt32(7),
                    SKU = reader.IsDBNull(8) ? null : reader.GetString(8)
                };
            }

            return null;
        }
        catch (Exception e)
        {
            _logger.LogError(e, "Error in ProductRepository::GetVariantByIdAsync: {Message}", e.Message);
            throw;
        }
    }
}