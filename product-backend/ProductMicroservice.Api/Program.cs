using System.Text.Json;
using System.Text.Json.Serialization;
using DotNetEnv;
using Prometheus;
using Microsoft.AspNetCore.HttpOverrides;
using ProductMicroservice.Api.Extensions;
using ProductMicroservice.Infrastructure.Options;
using ProductMicroservice.Infrastructure.Services.Abstractions;
using ProductMicroservice.Infrastructure.Services.Concrete;
using Serilog;

var builder = WebApplication.CreateBuilder(args);
builder.WebHost.UseUrls("http://0.0.0.0:5155");

Env.Load(".env");

builder.Services.AddControllers().AddJsonOptions(options =>
{
    options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter());
    options.JsonSerializerOptions.PropertyNamingPolicy = JsonNamingPolicy.CamelCase;
    options.JsonSerializerOptions.WriteIndented = true;
});

builder.Services.AddHttpClient<IAuthServiceClient, AuthServiceClient>(client =>
{
    client.BaseAddress = new Uri("http://localhost");
});

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

#region Database
string host = Env.GetString("HOST");
string port = Env.GetString("PORT");
string database = Env.GetString("DATABASE");
string username = Env.GetString("USERNAME");
string password = Env.GetString("PASSWORD");

string connectionString = $"Host={host};Port={port};Database={database};Username={username};Password={password}";

builder.Services.AddDatabase(connectionString);
#endregion

#region Repositories
builder.Services.AddRepositories();
#endregion

#region Cors
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", builder =>
    {
        builder.AllowAnyOrigin()
            .AllowAnyMethod()
            .AllowAnyHeader();
    });
});
#endregion

#region Services
builder.Services.AddServices();
#endregion

#region Authentication

builder.Services.AddAuthentication(builder.Configuration);

if (builder.Environment.IsDevelopment())
{
    builder.Services.AddSwaggerAuth();
}

#endregion

#region Cloudinary
builder.Services.Configure<CloudinarySettings>(builder.Configuration.GetSection("CloudinarySettings"));
builder.Services.AddScoped<ICloudinaryService, CloudinaryService>();
#endregion

#region Validation

builder.Services.AddValidation();

#endregion

builder.Host.UseSerilog((context, config) => 
{
    config.ReadFrom.Configuration(context.Configuration);
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseForwardedHeaders(new ForwardedHeadersOptions
{
    ForwardedHeaders = ForwardedHeaders.XForwardedFor | ForwardedHeaders.XForwardedProto
});

app.UseHttpsRedirection();

app.UseRouting();
app.UseCors("AllowAll");

app.UseAuthentication();
app.UseAuthorization();

app.UseHttpMetrics();

app.MapMetrics();   
app.MapControllers();

app.Run();