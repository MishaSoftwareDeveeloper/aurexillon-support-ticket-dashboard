using Aurexillon.Api.Common.Enums;
using Aurexillon.Api.DTOs.Tickets;
using Aurexillon.Api.Validators;
using FluentValidation;

namespace Aurexillon.Tests.Validators;

public class CreateTicketValidatorTests
{
    private readonly CreateTicketValidator _validator = new();

    private static CreateTicketRequest ValidRequest() => new()
    {
        Title = "Unable to complete payment",
        Description = "Customer receives an error after submitting the payment form.",
        CustomerName = "Jane Smith",
        CustomerEmail = "jane@example.com",
        Priority = TicketPriority.High
    };

    [Fact]
    public void CreateTicket_WithMissingTitle_ReturnsValidationError()
    {
        var request = ValidRequest();
        request.Title = string.Empty;

        var result = _validator.Validate(request);

        Assert.False(result.IsValid);
        Assert.Contains(result.Errors, e => e.PropertyName == nameof(CreateTicketRequest.Title));
    }

    [Fact]
    public void CreateTicket_WithValidRequest_PassesValidation()
    {
        var result = _validator.Validate(ValidRequest());

        Assert.True(result.IsValid);
    }
}
