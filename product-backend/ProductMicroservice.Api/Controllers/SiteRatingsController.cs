using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ProductMicroservice.Api.Routes;
using ProductMicroservice.Business.Service.Abstractions;
using ProductMicroservice.Contracts.Requests;

namespace ProductMicroservice.Api.Controllers;

[ApiController]
[Route(ApiRoutes.SiteRatingsController.Base)]
public class SiteRatingsController : ControllerBase
{
    private readonly ISiteRatingService _ratingService;

    public SiteRatingsController(ISiteRatingService ratingService)
    {
        _ratingService = ratingService;
    }
    
    [HttpPost(ApiRoutes.SiteRatingsController.Add)]
    [Authorize(Roles = "1")]
    public async Task<IActionResult> AddRating([FromBody] CreateSiteRatingRequest request)
    {
        var userId = int.Parse(User.Claims.First(c => c.Type == "id").Value);
        var rating = await _ratingService.AddRatingAsync(request, userId);
        return Ok(rating);
    }
    
    [HttpGet(ApiRoutes.SiteRatingsController.GetAll)]
    [AllowAnonymous]
    public async Task<IActionResult> GetAllRatings()
    {
        var ratings = await _ratingService.GetAllRatingsAsync();
        return Ok(ratings);
    }
    
    [HttpGet(ApiRoutes.SiteRatingsController.GetAverage)]
    [AllowAnonymous]
    public async Task<IActionResult> GetAverageRating()
    {
        var average = await _ratingService.GetAverageRatingAsync();
        return Ok(new { AverageRating = average });
    }
}