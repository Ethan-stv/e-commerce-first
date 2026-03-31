using ProductMicroservice.Contracts.DTOs;
using ProductMicroservice.Contracts.Requests;

namespace ProductMicroservice.Domain.Abstractions.Repositories;

public interface ISiteRatingRepository
{
    Task<SiteRatingDto> AddAsync(CreateSiteRatingRequest request, int userId);
    Task<IEnumerable<SiteRatingDto>> GetAllAsync();
    Task<decimal> GetAverageAsync();
}