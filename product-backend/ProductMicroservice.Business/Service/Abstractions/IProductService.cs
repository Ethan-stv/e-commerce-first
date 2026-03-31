using ProductMicroservice.Contracts.DTOs;
using ProductMicroservice.Contracts.Requests;

namespace ProductMicroservice.Business.Service.Abstractions;

public interface IProductService
{
    Task<ProductDto> GetProductByIdAsync(int id);
    Task<IEnumerable<ProductDto>> GetProductsAsync(int page = 1, int pageSize = 10, int? categoryId = null, string? searchTerm = null);
    Task<ProductDto> CreateProductAsync(CreateProductRequest product);
    Task<ProductDto> UpdateProductAsync(UpdateProductRequest product);
    Task<bool> DeleteProductAsync(int id);
    Task<ProductVariantDto> AddVariantToProductAsync(AddProductVariantRequest product);
    Task<bool> UpdateVariantQuantityAsync(int productId, string? sizeName, string? colorName, int quantity);
    Task<bool> DeleteVariantAsync(int productId);
    Task<bool> RemoveProductCount(int productId, int sizeId, int colorId, int count);
    Task<bool> UpdateProductStockAsync(string productId, int? variantId, int quantityChange);
    Task<bool> CheckProductAvailabilityAsync(string productId, int? variantId, int requestedQuantity);
}