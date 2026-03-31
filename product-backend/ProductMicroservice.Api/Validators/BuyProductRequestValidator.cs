using FluentValidation;
using ProductMicroservice.Contracts.Requests;

namespace ProductMicroservice.Api.Validators;

public class BuyProductRequestValidator : AbstractValidator<BuyProductRequest>
{
    public BuyProductRequestValidator()
    {
        RuleFor(x => x.ProductId).NotEmpty().NotNull().WithMessage("Product Id Is Required");
        RuleFor(x => x.Money).NotEmpty().NotNull().WithMessage("Money Is Required");
    }
}