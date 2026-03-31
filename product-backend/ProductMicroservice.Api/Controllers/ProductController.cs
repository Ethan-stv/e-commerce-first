using System.Security.Claims;
using System.Text.Json;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using ProductMicroservice.Api.Routes;
using ProductMicroservice.Business.Service.Abstractions;
using ProductMicroservice.Contracts.DTOs;
using ProductMicroservice.Contracts.Requests;
using ProductMicroservice.Domain.Models;
using ProductMicroservice.Infrastructure.Services.Abstractions;
using Serilog;
using ILogger = Serilog.ILogger;

namespace ProductMicroservice.Api.Controllers;

[ApiController]
[Route(ApiRoutes.ProductsController.Base)]
[Authorize]
public class ProductsController : ControllerBase
{
    private readonly IProductService _productService;
    private readonly ILogger<ProductsController> _logger;

    public ProductsController(
        IProductService productService,
        ILogger<ProductsController> logger)
    {
        _productService = productService;
        _logger = logger;
    }
    
    [HttpPost(ApiRoutes.ProductsController.Buy)]
    public async Task<ActionResult> Buy([FromBody] BuyProductRequest request)
    {
        ProductDto product = await _productService.GetProductByIdAsync(request.ProductId);

        if (product.Price > request.Money)
        {
            return Conflict(new
            {
                Message = "Not Enough Money"
            });
        }

        // await _productService.UpdateProductAsync();

        return Ok(new
        {
            Message = "Payment Was Successfull"
        });
    }

    [HttpPost(ApiRoutes.ProductsController.Create)]
    [Authorize(Roles = "2")]
    public async Task<ActionResult<ProductDto>> Create([FromForm] CreateProductRequest request)
    {
        try
        {
            if (request == null)
            {
                return BadRequest("Request cannot be null");
            }

            if (string.IsNullOrWhiteSpace(request.Name))
            {
                return BadRequest("Product name is required");
            }

            if (request.Photo != null)
            {
                try
                {
                    var cloudinaryService = HttpContext.RequestServices.GetRequiredService<ICloudinaryService>();
                    request.PhotoUrl = await cloudinaryService.UploadImageAsync(request.Photo);
                }
                catch (Exception uploadEx)
                {
                    return StatusCode(500, $"Photo upload failed {uploadEx.Message}");
                }
            }

            var createdProduct = await _productService.CreateProductAsync(request);

            if (createdProduct == null)
            {
                return StatusCode(500, "Product creation failed");
            }

            return CreatedAtAction(nameof(GetById), new { id = createdProduct.Id }, createdProduct);
        }
        catch (Exception ex)
        {
            return StatusCode(500, new
            {
                TraceId = HttpContext.TraceIdentifier,
                Message = "An unexpected error occurred",
                Detail = ex.Message
            });
        }
    }

    [HttpPost(ApiRoutes.ProductsController.AddVariant)]
    [Authorize(Roles = "2")]
    public async Task<ActionResult<ProductVariantDto>> AddVariant([FromBody] AddProductVariantRequest request)
    {
        try
        {
            _logger.LogInformation("Received add variant request: {@Request}", request);
        
            var result = await _productService.AddVariantToProductAsync(request);
            if (result == null)
            {
                return BadRequest("Failed to add variant to product");
            }
        
            _logger.LogInformation("Added variant: {@Result}", result);
            return Ok(result);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error adding variant");
            return StatusCode(500, new
            {
                TraceId = HttpContext.TraceIdentifier,
                Message = "An unexpected error occurred",
                Detail = ex.Message
            });
        }
    }
    
    [HttpPut(ApiRoutes.ProductsController.UpdateVariantQuantity)]
    [Authorize(Roles = "2")]
    public async Task<IActionResult> UpdateVariantQuantity(
        int productId, 
        [FromQuery] string? sizeName, 
        [FromQuery] string? colorName, 
        [FromBody] int quantity)
    {
        try
        {
            var result = await _productService.UpdateVariantQuantityAsync(productId, sizeName, colorName, quantity);
            if (!result)
            {
                return NotFound();
            }
            return NoContent();
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error updating variant quantity");
            return StatusCode(500, "Internal server error");
        }
    }
    
    [HttpDelete(ApiRoutes.ProductsController.DeleteVariant)]
    [Authorize(Roles = "2")]
    public async Task<IActionResult> DeleteVariant(int variantId)
    {
        try
        {
            var result = await _productService.DeleteVariantAsync(variantId);
            if (!result)
            {
                return NotFound();
            }
            return NoContent();
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error deleting variant");
            return StatusCode(500, "Internal server error");
        }
    }
    
    [HttpGet(ApiRoutes.ProductsController.GetById)]
    [AllowAnonymous]
    public async Task<ActionResult<ProductDto>> GetById(int id)
    {
        try
        {
            var product = await _productService.GetProductByIdAsync(id);
            if (product == null)
            {
                return NotFound();
            }
            return Ok(product);
        }
        catch (Exception ex)
        {
            return StatusCode(500, "Internal server error");
        }
    }

    [HttpGet(ApiRoutes.ProductsController.GetAll)]
    [AllowAnonymous]
    public async Task<ActionResult<IEnumerable<ProductDto>>> GetAll(
        [FromQuery] int page = 1, 
        [FromQuery] int pageSize = 10, 
        [FromQuery] int? categoryId = null, 
        [FromQuery] string? searchTerm = null)
    {
        try
        {
            var products = await _productService.GetProductsAsync(page, pageSize, categoryId, searchTerm);
            return Ok(products);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error getting products");
            return StatusCode(500, "Internal server error");
        }
    }

    [HttpPut(ApiRoutes.ProductsController.Update)]
    [Authorize(Roles = "2")]
    public async Task<ActionResult<ProductDto>> Update(
        int id,
        [FromForm] UpdateProductRequest request)
    {
        try
        {
            if (id != request.Id)
            {
                return BadRequest("ID in path and body do not match");
            }

            if (request.Photo != null)
            {
                try
                {
                    var cloudinaryService = HttpContext.RequestServices.GetRequiredService<ICloudinaryService>();
                    request.PhotoUrl = await cloudinaryService.UploadImageAsync(request.Photo);
                }
                catch (Exception uploadEx)
                {
                    return StatusCode(500, "Photo upload failed");
                }
            }

            var updatedProduct = await _productService.UpdateProductAsync(request);
            if (updatedProduct == null)
            {
                return NotFound();
            }

            return Ok(updatedProduct);
        }
        catch (Exception ex)
        {
            return StatusCode(500, "Internal server error");
        }
    }

    [HttpDelete(ApiRoutes.ProductsController.Delete)]
    [Authorize(Roles = "2")]
    public async Task<ActionResult> Delete(int id)
    {
        try
        {
            var isDeleted = await _productService.DeleteProductAsync(id);
            if (!isDeleted)
            {
                return NotFound();
            }
            return NoContent();
        }
        catch (Exception ex)
        {
            return StatusCode(500, "Internal server error");
        }
    }

    [HttpGet(ApiRoutes.ProductsController.WhoIAm)]
    [Authorize]
    public async Task<IActionResult> WhoAmI()
    {
        try
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            var role = User.FindFirstValue(ClaimTypes.Role);
            return Ok(new { UserId = userId, Role = role });
        }
        catch (Exception ex)
        {
            return StatusCode(500, "Internal server error");
        }
    }
}