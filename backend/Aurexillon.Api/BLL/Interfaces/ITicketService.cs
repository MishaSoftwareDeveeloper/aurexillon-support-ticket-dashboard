using Aurexillon.Api.DTOs.Tickets;

namespace Aurexillon.Api.BLL.Interfaces;

public interface ITicketService
{
    /// <summary>
    /// Returns tickets matching the optional status and priority filters, newest first.
    /// </summary>
    Task<IReadOnlyList<TicketListItemDto>> GetTicketsAsync(
        TicketFilterDto filter,
        CancellationToken cancellationToken = default);

    /// <summary>
    /// Returns the details of a single ticket. Throws <see cref="Common.Exceptions.NotFoundException"/> when missing.
    /// </summary>
    Task<TicketDetailDto> GetTicketByIdAsync(int id, CancellationToken cancellationToken = default);

    /// <summary>
    /// Creates a new ticket. New tickets always start with status Open.
    /// </summary>
    Task<TicketDetailDto> CreateTicketAsync(
        CreateTicketRequest request,
        CancellationToken cancellationToken = default);

    /// <summary>
    /// Updates an existing ticket (primarily its status). Throws <see cref="Common.Exceptions.NotFoundException"/> when missing.
    /// </summary>
    Task<TicketDetailDto> UpdateTicketAsync(
        int id,
        UpdateTicketRequest request,
        CancellationToken cancellationToken = default);
}
