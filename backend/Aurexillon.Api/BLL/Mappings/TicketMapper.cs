using Aurexillon.Api.Common.Enums;
using Aurexillon.Api.DAL.Entities;
using Aurexillon.Api.DTOs.Tickets;

namespace Aurexillon.Api.BLL.Mappings;

public static class TicketMapper
{
    public static TicketListItemDto ToListItemDto(Ticket entity)
    {
        return new TicketListItemDto
        {
            Id = entity.Id,
            Title = entity.Title,
            CustomerName = entity.CustomerName,
            Status = entity.Status,
            Priority = entity.Priority,
            CreatedAt = entity.CreatedAt
        };
    }

    public static TicketDetailDto ToDetailDto(Ticket entity)
    {
        return new TicketDetailDto
        {
            Id = entity.Id,
            Title = entity.Title,
            Description = entity.Description,
            CustomerName = entity.CustomerName,
            CustomerEmail = entity.CustomerEmail,
            Status = entity.Status,
            Priority = entity.Priority,
            CreatedAt = entity.CreatedAt,
            UpdatedAt = entity.UpdatedAt
        };
    }

    public static Ticket ToEntity(CreateTicketRequest request)
    {
        return new Ticket
        {
            Title = request.Title,
            Description = request.Description,
            CustomerName = request.CustomerName,
            CustomerEmail = request.CustomerEmail,
            Priority = request.Priority ?? TicketPriority.Medium
        };
    }
}
