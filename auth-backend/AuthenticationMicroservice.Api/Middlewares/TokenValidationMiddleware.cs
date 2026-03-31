using AuthenticationMicroservice.Business.Service.Abstractions;

namespace AuthenticationMicroservice.Api.Middlewares;

public class TokenValidationMiddleware
{
    private readonly RequestDelegate _next;

    public TokenValidationMiddleware(RequestDelegate next)
    {
        _next = next;
    }

    public async Task Invoke(HttpContext context, IUsersService usersService)
    {
        var token = context.Request.Headers["Authorization"].ToString().Replace("Bearer ", "");
        
        if (!string.IsNullOrEmpty(token) && !await usersService.IsTokenValid(token))
        {
            context.Response.StatusCode = 401;
            await context.Response.WriteAsync("Token is invalid or revoked");
            return;
        }

        await _next(context);
    }
}