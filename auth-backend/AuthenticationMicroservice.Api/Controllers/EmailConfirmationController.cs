using AuthenticationMicroservice.Api.Routes;
using AuthenticationMicroservice.Business.Service.Abstractions;
using AuthenticationMicroservice.Contracts.Requests;
using Microsoft.AspNetCore.Mvc;

namespace AuthenticationMicroservice.Api.Controllers;

[ApiController]
[Route(ApiRoutes.EmailConfirmationController.Base)]
public class EmailConfirmationController : ControllerBase
{
    private readonly IUsersService _usersService;
    private readonly ILogger<EmailConfirmationController> _logger;

    public EmailConfirmationController(
        IUsersService usersService, 
        ILogger<EmailConfirmationController> logger)
    {
        _usersService = usersService;
        _logger = logger;
    }

    [HttpPost(ApiRoutes.EmailConfirmationController.ConfirmEmail)]
    public async Task<ActionResult> ConfirmEmail([FromQuery] string token)
    {
        if (string.IsNullOrEmpty(token))
        {
            return BadRequest("Token is required");
        }

        try
        {
            token = Uri.UnescapeDataString(token);
            var result = await _usersService.ConfirmEmailAsync(token);

            if (!result)
            {
                return BadRequest(new { Message = "Email could not be confirmed" });
            }
        
            return Ok(new {Message = "Email confirmed successfully" });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error confirming email for token: {Token}", token);
            return StatusCode(500, "Internal server error");
        }
    }

    [HttpPost(ApiRoutes.EmailConfirmationController.ResendConfirmation)]
    public async Task<ActionResult> ResendConfirmation([FromBody] ResendConfirmationRequest request)
    {
        if (string.IsNullOrEmpty(request.Email))
        {
            return BadRequest("Email is required");
        }
    
        if (!IsValidEmail(request.Email))
        {
            return BadRequest("Invalid email format");
        }

        try
        {
            var result = await _usersService.ResendConfirmationEmailAsync(request.Email);
        
            if (!result)
            {
                return BadRequest(new { Message = "Failed to send confirmation email" });
            }
        
            return Ok(new {Message = "Confirmation email sent" });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Error in ResendConfirmation for email: {Email}", request.Email);
            return StatusCode(500, "Internal server error");
        }
    }
    
    private bool IsValidEmail(string email)
    {
        try {
            var addr = new System.Net.Mail.MailAddress(email);
            return addr.Address == email;
        }
        catch {
            return false;
        }
    }
}
