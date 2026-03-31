using ProductMicroservice.Contracts.DTOs;
using ProductMicroservice.Contracts.Requests;

namespace ProductMicroservice.Business.Service.Abstractions;

public interface ISiteRatingService
{
    Task<SiteRatingDto> AddRatingAsync(CreateSiteRatingRequest request, int userId);
    Task<IEnumerable<SiteRatingDto>> GetAllRatingsAsync();
    Task<decimal> GetAverageRatingAsync();

}