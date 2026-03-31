using System.Security.Claims;
using System.Text;
using ProductMicroservice.Business.Service.Abstractions;
using ProductMicroservice.Domain.Abstractions.Repositories;
using ProductMicroservice.DataAccess.Repositories;
using FluentValidation;
using FluentValidation.AspNetCore;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using Npgsql;
using ProductMicroservice.Infrastructure.Services.Concrete;
using ProductMicroservice.Infrastructure.Services.Abstractions;
using Microsoft.OpenApi.Models;
using ProductMicroservice.Api.Validators;
using ProductMicroservice.Business.Service.Concrete;

namespace ProductMicroservice.Api.Extensions;

public static class ServiceStorageExtensions
{
    public static void AddDatabase(this IServiceCollection services, string connectionString)
    {
        services.AddTransient<NpgsqlConnection>(provider => new NpgsqlConnection(connectionString));
    }

    public static void AddRepositories(this IServiceCollection services)
    {
        services.AddScoped<IProductRepository, ProductRepository>();
        services.AddScoped<ISiteRatingRepository, SiteRatingRepository>();
        services.AddScoped<IProductRatingRepository, ProductRatingRepository>();
        services.AddScoped<IUsersRepository, UsersRepository>();
    }

    public static void AddServices(this IServiceCollection services)
    {
        services.AddScoped<IProductService, ProductService>();
        services.AddScoped<ICloudinaryService, CloudinaryService>();
        services.AddScoped<ISiteRatingService, SiteRatingService>();
        services.AddScoped<IProductRatingService, ProductRatingService>();
    }

    public static void AddValidation(this IServiceCollection services)
    {
        services.AddFluentValidationAutoValidation();
        services.AddValidatorsFromAssemblyContaining(typeof(CreateProductRequestValidator));
        services.AddValidatorsFromAssemblyContaining(typeof(UpdateProductRequestValidator));
        services.AddValidatorsFromAssemblyContaining(typeof(BuyProductRequestValidator));
    }

    public static void AddSwaggerAuth(this IServiceCollection services)
    {
        services.AddSwaggerGen(options =>
        {
            OpenApiSecurityScheme securityScheme = new OpenApiSecurityScheme
            {
                Name = "Jwt Authentication",
                Description = "Type in a valid JWT Bearer",
                In = ParameterLocation.Header,
                Type = SecuritySchemeType.Http,
                Scheme = "Bearer",
                BearerFormat = "Jwt",
                Reference = new OpenApiReference
                {
                    Id = JwtBearerDefaults.AuthenticationScheme,
                    Type = ReferenceType.SecurityScheme
                }
            }
                ;
            options.AddSecurityDefinition(securityScheme.Reference.Id, securityScheme);

            options.AddSecurityRequirement(new OpenApiSecurityRequirement
            {
                { securityScheme, Array.Empty<string>() }
            });
        });
    }

    public static void AddAuthentication(this IServiceCollection services, IConfiguration configuration)
    {
        services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
            .AddJwtBearer(options =>
            {
                options.TokenValidationParameters = new TokenValidationParameters
                {
                    ValidateIssuer = true,
                    ValidateAudience = true,
                    ValidateIssuerSigningKey = true,
                    ValidateLifetime = true,
                    ClockSkew = TimeSpan.Zero,
                    ValidIssuer = configuration["Jwt:Issuer"],
                    ValidAudience = configuration["Jwt:Audience"],
                    IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(configuration["Jwt:Key"]!)),

                    RoleClaimType = ClaimTypes.Role
                };
            });
    }

    public static void AddSwaggerConfig(this IServiceCollection services)
    {
        services.AddSwaggerGen(options =>
        {
            options.SwaggerDoc("v1", new OpenApiInfo
            {
                Title = "Product Microservice API",
                Version = "v1"
            });
        });
    }
}