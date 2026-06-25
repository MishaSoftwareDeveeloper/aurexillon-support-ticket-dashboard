using Aurexillon.Api.Common.Enums;

namespace Aurexillon.Api.DTOs.Tickets;

public class CreateTicketRequest
{
    public string Title { get; set; } = string.Empty;

    public string Description { get; set; } = string.Empty;

    public string CustomerName { get; set; } = string.Empty;

    public string CustomerEmail { get; set; } = string.Empty;

    public TicketPriority? Priority { get; set; }
}
