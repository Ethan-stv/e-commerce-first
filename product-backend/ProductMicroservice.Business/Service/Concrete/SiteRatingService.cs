using ProductMicroservice.Business.Service.Abstractions;
using ProductMicroservice.Contracts.DTOs;
using ProductMicroservice.Contracts.Requests;
using ProductMicroservice.Domain.Abstractions.Repositories;
using ProductMicroservice.Infrastructure.Services.Abstractions;

namespace ProductMicroservice.Business.Service.Concrete;

public class SiteRatingService : ISiteRatingService
{
    private readonly ISiteRatingRepository _ratingRepository;

    public SiteRatingService(
        ISiteRatingRepository ratingRepository)
    {
        _ratingRepository = ratingRepository;
    }
    
    public async Task<SiteRatingDto> AddRatingAsync(CreateSiteRatingRequest request, int userId)
    {
        var addedRating = await _ratingRepository.AddAsync(request, userId);
        
        return new SiteRatingDto
        {
            Id = addedRating.Id,
            UserId = addedRating.UserId,
            UserName = addedRating.UserName,
            Rating = addedRating.Rating,
            ReviewText = addedRating.ReviewText,
            CreatedAt = addedRating.CreatedAt
        };
    }

    public async Task<IEnumerable<SiteRatingDto>> GetAllRatingsAsync()
    {
        var ratings = await _ratingRepository.GetAllAsync();
        var result = new List<SiteRatingDto>();
        
        foreach (var rating in ratings)
        {
            result.Add(new SiteRatingDto
            {
                Id = rating.Id,
                UserId = rating.UserId,
                UserName = rating.UserName,
                Rating = rating.Rating,
                ReviewText = rating.ReviewText,
                CreatedAt = rating.CreatedAt
            });
        }
        
        return result;
    }

    public async Task<decimal> GetAverageRatingAsync()
    {
        return await _ratingRepository.GetAverageAsync();
    }
}