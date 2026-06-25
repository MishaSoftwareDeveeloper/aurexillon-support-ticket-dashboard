using Aurexillon.Api.BLL.Interfaces;
using Aurexillon.Api.BLL.Mappings;
using Aurexillon.Api.Common.Enums;
using Aurexillon.Api.Common.Exceptions;
using Aurexillon.Api.DAL.Entities;
using Aurexillon.Api.DAL.Repositories;
using Aurexillon.Api.DTOs.Tickets;

namespace Aurexillon.Api.BLL.Services;

public class TicketService : ITicketService
{
    private readonly ITicketRepository _repository;
    private readonly ILogger<TicketService> _logger;

    public TicketService(ITicketRepository repository, ILogger<TicketService> logger)
    {
        _repository = repository;
        _logger = logger;
    }

    public async Task<IReadOnlyList<TicketListItemDto>> GetTicketsAsync(
        TicketFilterDto filter,
        CancellationToken cancellationToken = default)
    {
        var tickets = await _repository.GetAllAsync(filter.Status, filter.Priority, cancellationToken);

        return tickets
            .Select(TicketMapper.ToListItemDto)
            .ToList();
    }

    public async Task<TicketDetailDto> GetTicketByIdAsync(int id, CancellationToken cancellationToken = default)
    {
        var ticket = await _repository.GetByIdAsync(id, cancellationToken);

        if (ticket is null)
        {
            throw new NotFoundException($"Ticket with id {id} was not found.");
        }

        return TicketMapper.ToDetailDto(ticket);
    }

    public async Task<TicketDetailDto> CreateTicketAsync(
        CreateTicketRequest request,
        CancellationToken cancellationToken = default)
    {
        var ticket = TicketMapper.ToEntity(request);

        // New tickets always start as Open; timestamps are set in UTC.
        ticket.Status = TicketStatus.Open;
        ticket.CreatedAt = DateTime.UtcNow;
        ticket.UpdatedAt = ticket.CreatedAt;

        var created = await _repository.AddAsync(ticket, cancellationToken);

        _logger.LogInformation("Ticket created (id: {TicketId}).", created.Id);

        return TicketMapper.ToDetailDto(created);
    }

    public async Task<TicketDetailDto> UpdateTicketAsync(
        int id,
        UpdateTicketRequest request,
        CancellationToken cancellationToken = default)
    {
        var ticket = await _repository.GetByIdAsync(id, cancellationToken);

        if (ticket is null)
        {
            throw new NotFoundException($"Ticket with id {id} was not found.");
        }

        if (request.Status.HasValue)
        {
            ticket.Status = request.Status.Value;
        }

        if (request.Priority.HasValue)
        {
            ticket.Priority = request.Priority.Value;
        }

        ticket.UpdatedAt = DateTime.UtcNow;

        await _repository.UpdateAsync(ticket, cancellationToken);

        _logger.LogInformation(
            "Ticket updated (id: {TicketId}, status: {Status}).",
            ticket.Id,
            ticket.Status);

        return TicketMapper.ToDetailDto(ticket);
    }
}
