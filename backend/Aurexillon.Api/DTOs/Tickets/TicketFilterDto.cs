using Aurexillon.Api.Common.Enums;

namespace Aurexillon.Api.DTOs.Tickets;

public class TicketFilterDto
{
    public TicketStatus? Status { get; set; }

    public TicketPriority? Priority { get; set; }
}
