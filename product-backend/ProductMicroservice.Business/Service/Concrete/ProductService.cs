using Microsoft.Extensions.Logging;
using ProductMicroservice.Business.Service.Abstractions;
using ProductMicroservice.Contracts.DTOs;
using ProductMicroservice.Contracts.Requests;
using ProductMicroservice.Domain.Abstractions.Repositories;

namespace ProductMicroservice.Business.Service.Concrete;

public class ProductService : IProductService
{
    private readonly IProductRepository _productRepository;
    private readonly ILogger<ProductService> _logger;

    public ProductService(
        IProductRepository productRepository, ILogger<ProductService> logger)
    {
        _productRepository = productRepository;
        _logger = logger;
    }

    public async Task<ProductDto> GetProductByIdAsync(int id)
        => await _productRepository.GetByIdAsync(id);

    public async Task<IEnumerable<ProductDto>> GetProductsAsync(int page = 1, int pageSize = 10, int? categoryId = null, string? searchTerm = null)
        => await _productRepository.GetAllAsync(page, pageSize, categoryId, searchTerm);

    public async Task<ProductDto> CreateProductAsync(CreateProductRequest request)
    {
        _logger.LogDebug("Creating product {@ProductRequest}", request);

        try
        {
            if (request.Price <= 0)
            {
                throw new ArgumentException("Price must be positive");
            }

            var result = await _productRepository.CreateAsync(request);
            _logger.LogDebug("Created product {@Product}", result);
            return result;
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error creating product");
            throw;
        }
    }

    public async Task<ProductDto> UpdateProductAsync(UpdateProductRequest request)
    {
        try
        {
            var existingProduct = await _productRepository.GetByIdAsync(request.Id);
            if (existingProduct == null)
            {
                return null;
            }

            var updatedProduct = await _productRepository.UpdateAsync(request);

            return updatedProduct;
        }
        catch (Exception ex)
        {
            throw;
        }
    }

    public async Task<bool> DeleteProductAsync(int id)
        => await _productRepository.DeleteAsync(id);
    
    public async Task<ProductVariantDto> AddVariantToProductAsync(AddProductVariantRequest request)
        => await _productRepository.AddVariantToProductAsync(request);

    public async Task<bool> UpdateVariantQuantityAsync(int productId, string? sizeName, string? colorName, int quantity)
        => await _productRepository.UpdateVariantQuantityAsync(productId, sizeName, colorName, quantity);

    public async Task<bool> DeleteVariantAsync(int variantId)
        => await _productRepository.DeleteVariantAsync(variantId);

    public async Task<bool> RemoveProductCount(int productId, int sizeId, int colorId, int count)
    {
        bool result = await _productRepository.RemoveProductCount(productId, sizeId, colorId, count);

        return result;
    }

    public async Task<bool> UpdateProductStockAsync(string productId, int? variantId, int quantityChange)
    {
        try
        {
            if (variantId.HasValue)
            {
                return await _productRepository.UpdateProductVariantQuantity(variantId.Value, quantityChange);
            }
            else
            {
                if (int.TryParse(productId, out int productIdInt))
                {
                    return await _productRepository.UpdateProductQuantity(productIdInt, quantityChange);
                }
                else
                {
                    _logger.LogError("Invalid product ID format: {ProductId}", productId);
                    return false;
                }
            }
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error updating product stock for product {ProductId}, variant {VariantId}", productId, variantId);
            return false;
        }
    }

    public async Task<bool> CheckProductAvailabilityAsync(string productId, int? variantId, int requestedQuantity)
    {
        try
        {
            if (variantId.HasValue)
            {
                var variant = await _productRepository.GetVariantByIdAsync(variantId.Value);
                return variant != null && variant.Quantity >= requestedQuantity;
            }
            else
            {
                var product = await _productRepository.GetByIdAsync(int.Parse(productId));
                return product != null;
            }
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error checking product availability for product {ProductId}, variant {VariantId}", productId, variantId);
            return false;
        }
    }
}