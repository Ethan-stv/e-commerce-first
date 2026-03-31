using ProductMicroservice.Business.Service.Abstractions;
using ProductMicroservice.Contracts.DTOs;
using ProductMicroservice.Contracts.Requests;
using ProductMicroservice.Domain.Abstractions.Repositories;
using ProductMicroservice.Infrastructure.Services.Abstractions;

namespace ProductMicroservice.Business.Service.Concrete;

public class ProductRatingService : IProductRatingService
{
    private readonly IProductRatingRepository _ratingRepository;
    private readonly IAuthServiceClient _authClient;

    public ProductRatingService(
        IProductRatingRepository ratingRepository, 
        IAuthServiceClient authClient)
    {
        _ratingRepository = ratingRepository;
        _authClient = authClient;
    }
    
    public async Task<ProductRatingDto> AddRatingAsync(CreateProductRatingRequest request, int userId)
    {
        var rating = await _ratingRepository.AddRatingAsync(request, userId);
        
        return rating;
    }

    public async Task<IEnumerable<ProductRatingDto>> GetRatingsAsync(int productId)
    {
        var ratings = await _ratingRepository.GetRatingsByProductIdAsync(productId);
        
        return ratings;
    }

    public async Task<decimal> GetAverageRatingAsync(int productId)
    {
        return await _ratingRepository.GetAverageRatingByProductIdAsync(productId);
    }

    public async Task<ProductDto> GetProductWithRatingsAsync(int productId)
    {
        var product = await _ratingRepository.GetProductWithRatingsAsync(productId);
        
        return product;
    }
}