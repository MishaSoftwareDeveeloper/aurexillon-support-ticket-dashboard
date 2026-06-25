using Aurexillon.Api.Common.Enums;
using Aurexillon.Api.DTOs.Tickets;
using Aurexillon.Api.Validators;
using FluentValidation;

namespace Aurexillon.Tests.Validators;

public class UpdateTicketValidatorTests
{
    private readonly UpdateTicketValidator _validator = new();

    [Fact]
    public void Update_WithStatusOnly_PassesValidation()
    {
        var request = new UpdateTicketRequest { Status = TicketStatus.InProgress };

        var result = _validator.Validate(request);

        Assert.True(result.IsValid);
    }

    [Fact]
    public void Update_WithPriorityOnly_PassesValidation()
    {
        var request = new UpdateTicketRequest { Priority = TicketPriority.High };

        var result = _validator.Validate(request);

        Assert.True(result.IsValid);
    }

    [Fact]
    public void Update_WithStatusAndPriority_PassesValidation()
    {
        var request = new UpdateTicketRequest
        {
            Status = TicketStatus.Resolved,
            Priority = TicketPriority.Low
        };

        var result = _validator.Validate(request);

        Assert.True(result.IsValid);
    }

    [Fact]
    public void Update_WithEmptyBody_ReturnsValidationError()
    {
        var request = new UpdateTicketRequest();

        var result = _validator.Validate(request);

        Assert.False(result.IsValid);
    }
}
