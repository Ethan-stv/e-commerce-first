using ProductMicroservice.Contracts.DTOs;
using ProductMicroservice.Contracts.Requests;

namespace ProductMicroservice.Domain.Abstractions.Repositories;

public interface IProductRatingRepository
{
    Task<ProductRatingDto> AddRatingAsync(CreateProductRatingRequest request, int userId);
    Task<IEnumerable<ProductRatingDto>> GetRatingsByProductIdAsync(int productId);
    Task<decimal> GetAverageRatingByProductIdAsync(int productId);
    Task<ProductDto> GetProductWithRatingsAsync(int productId);
}