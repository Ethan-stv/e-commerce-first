namespace ProductMicroservice.Api.Routes;

public static class ApiRoutes
{
    public static class ProductsController
    {
        public const string Base = "Products";

        public const string Create = "Create";
        public const string GetById = "GetById/{id}";
        public const string GetAll = "GetAll";
        public const string Update = "Update/{id}";
        public const string Delete = "Delete/{id}";
        public const string WhoIAm = Base + "/WhoIAm";
        public const string AddVariant = Base + "/variant";
        public const string UpdateVariantQuantity = "UpdateVariantQuantity/{id}";
        public const string DeleteVariant = "DeleteVariant/{id}";
        public const string Buy = "Buy";
    }

    public static class SiteRatingsController
    {
        public const string Base = "SiteRatings";
        public const string Add = "Add";
        public const string GetAll = "GetAll";
        public const string GetAverage = "GetAverage";
    }

    public static class ProductRatingsController
    {
        public const string Base = "ProductRatings";
        public const string Add = "Add";
        public const string GetAll = "GetAll";
        public const string GetAverage = "GetAverage";
        public const string GetProductWithRatings = "GetProductWithRatings";
    }
}