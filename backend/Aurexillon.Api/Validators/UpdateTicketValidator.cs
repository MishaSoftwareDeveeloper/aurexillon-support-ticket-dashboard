using Aurexillon.Api.DTOs.Tickets;
using FluentValidation;

namespace Aurexillon.Api.Validators;

public class UpdateTicketValidator : AbstractValidator<UpdateTicketRequest>
{
    public UpdateTicketValidator()
    {
        // A PATCH may update status only, priority only, or both — but at least one is required.
        RuleFor(x => x.Status)
            .IsInEnum()
            .When(x => x.Status.HasValue);

        RuleFor(x => x.Priority)
            .IsInEnum()
            .When(x => x.Priority.HasValue);

        RuleFor(x => x)
            .Must(request => request.Status.HasValue || request.Priority.HasValue)
            .WithName("request")
            .WithMessage("At least one of Status or Priority must be provided.");
    }
}
