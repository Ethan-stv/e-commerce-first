using ProductMicroservice.Contracts.DTOs;
using ProductMicroservice.Contracts.Requests;

namespace ProductMicroservice.Business.Service.Abstractions;

public interface IProductRatingService
{
    Task<ProductRatingDto> AddRatingAsync(CreateProductRatingRequest request, int userId);
    Task<IEnumerable<ProductRatingDto>> GetRatingsAsync(int productId);
    Task<decimal> GetAverageRatingAsync(int productId);
    Task<ProductDto> GetProductWithRatingsAsync(int productId);
}