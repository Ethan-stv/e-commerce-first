using System.Net;
using System.Net.Mail;
using AuthenticationMicroservice.Domain.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;

namespace AuthenticationMicroservice.Business.Service.Concrete;

public class SmtpEmailService : IEmailService 
{
    private readonly SmtpSettings _smtpSettings;
    private readonly ILogger<SmtpEmailService> _logger;
    private readonly IHttpContextAccessor _httpContextAccessor;

    public SmtpEmailService(
        IOptions<SmtpSettings> smtpSettings, 
        ILogger<SmtpEmailService> logger,
        IHttpContextAccessor httpContextAccessor)
    {
        _smtpSettings = smtpSettings.Value;
        _logger = logger;
        _httpContextAccessor = httpContextAccessor;
    }
    
    public async Task SendEmailConfirmationAsync(string email, string confirmationToken)
    {
        try
        {
            if (string.IsNullOrEmpty(email))
                throw new ArgumentException("Email cannot be null or empty", nameof(email));
            
            var request = _httpContextAccessor.HttpContext.Request;
            var baseUrl = $"{request.Scheme}://{request.Host}";
            var confirmationLink = $"{baseUrl}/confirm-email?token={Uri.EscapeDataString(confirmationToken)}";

            using var client = new SmtpClient(_smtpSettings.Host, _smtpSettings.Port)
            {
                Credentials = new NetworkCredential(_smtpSettings.Username, _smtpSettings.Password),
                EnableSsl = _smtpSettings.EnableSsl,
            };

            var message = new MailMessage
            {
                From = new MailAddress(_smtpSettings.FromEmail, _smtpSettings.FromName),
                Subject = "Email Confirmation",
                Body = $"Please confirm your email by clicking the link: <a href='{confirmationLink}'>Confirm Email</a>",
                IsBodyHtml = true
            };

            message.To.Add(email);
            await client.SendMailAsync(message);
            _logger.LogInformation($"Confirmation email sent to {email}");
        }
        catch (Exception e)
        {
            _logger.LogError(e, $"Error sending email to {email}");
            throw;
        }
    }
}
