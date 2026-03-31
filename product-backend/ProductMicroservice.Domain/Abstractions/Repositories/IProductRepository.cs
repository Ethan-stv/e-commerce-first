using ProductMicroservice.Contracts.DTOs;
using ProductMicroservice.Contracts.Requests;

namespace ProductMicroservice.Domain.Abstractions.Repositories;

public interface IProductRepository
{
    Task<ProductDto> GetByIdAsync(int id);
    Task<IEnumerable<ProductDto>> GetAllAsync(int page = 1, int pageSize = 10, int? categoryId = null, string? searchTerm = null);
    Task<ProductDto> CreateAsync(CreateProductRequest product);
    Task<ProductVariantDto> AddVariantToProductAsync(AddProductVariantRequest request);
    Task<bool> UpdateVariantQuantityAsync(int productId, string? sizeName, string? colorName, int quantity);
    Task<bool> DeleteVariantAsync(int variantId);
    Task<ProductDto> UpdateAsync(UpdateProductRequest product);
    Task<bool> DeleteAsync(int id);
    Task<bool> RemoveProductCount(int productId, int sizeId, int colorId, int count);
    Task<bool> UpdateProductVariantQuantity(int variantId, int quantityChange);
    Task<bool> UpdateProductQuantity(int productId, int quantityChange);
    Task<ProductVariantDto> GetVariantByIdAsync(int variantId);
}