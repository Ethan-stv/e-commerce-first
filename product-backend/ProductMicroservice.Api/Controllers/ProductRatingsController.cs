using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ProductMicroservice.Api.Routes;
using ProductMicroservice.Business.Service.Abstractions;
using ProductMicroservice.Contracts.Requests;

namespace ProductMicroservice.Api.Controllers;

[ApiController]
[Route(ApiRoutes.ProductRatingsController.Base)]
public class ProductRatingsController: ControllerBase
{
    private IProductRatingService _ratingService;
    
    public ProductRatingsController(IProductRatingService ratingService)
    {
        _ratingService = ratingService;
    }

    [HttpPost(ApiRoutes.ProductRatingsController.Add)]
    [Authorize(Roles = "1")]
    public async Task<IActionResult> AddRating([FromBody] CreateProductRatingRequest request)
    {
        var userId = int.Parse(User.Claims.First(c => c.Type == "id").Value);
        var rating = await _ratingService.AddRatingAsync(request, userId);
        return Ok(rating);
    }
    
    [HttpGet(ApiRoutes.ProductRatingsController.GetAll)]
    [AllowAnonymous]
    public async Task<IActionResult> GetRatings(int productId)
    {
        var ratings = await _ratingService.GetRatingsAsync(productId);
        return Ok(ratings);
    }
    
    [HttpGet(ApiRoutes.ProductRatingsController.GetAverage)]
    [AllowAnonymous]
    public async Task<IActionResult> GetAverageRating(int productId)
    {
        var average = await _ratingService.GetAverageRatingAsync(productId);
        return Ok(new { AverageRating = average });
    }
    
    [HttpGet(ApiRoutes.ProductRatingsController.GetProductWithRatings)]
    [AllowAnonymous]
    public async Task<IActionResult> GetProductWithRatings(int productId)
    {
        var product = await _ratingService.GetProductWithRatingsAsync(productId);
        return Ok(product);
    }
}