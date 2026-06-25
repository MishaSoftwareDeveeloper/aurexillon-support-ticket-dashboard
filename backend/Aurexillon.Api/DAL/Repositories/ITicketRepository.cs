using Aurexillon.Api.Common.Enums;
using Aurexillon.Api.DAL.Entities;

namespace Aurexillon.Api.DAL.Repositories;

public interface ITicketRepository
{
    Task<IReadOnlyList<Ticket>> GetAllAsync(
        TicketStatus? status,
        TicketPriority? priority,
        CancellationToken cancellationToken = default);

    Task<Ticket?> GetByIdAsync(int id, CancellationToken cancellationToken = default);

    Task<Ticket> AddAsync(Ticket ticket, CancellationToken cancellationToken = default);

    Task UpdateAsync(Ticket ticket, CancellationToken cancellationToken = default);
}
