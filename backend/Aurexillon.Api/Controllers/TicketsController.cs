using Aurexillon.Api.BLL.Interfaces;
using Aurexillon.Api.DTOs.Tickets;
using Microsoft.AspNetCore.Mvc;

namespace Aurexillon.Api.Controllers;

/// <summary>
/// REST endpoints for support tickets. Thin HTTP adapter over <see cref="ITicketService"/>.
/// </summary>
[ApiController]
[Route("api/tickets")]
[Produces("application/json")]
public class TicketsController : ControllerBase
{
    private readonly ITicketService _ticketService;

    public TicketsController(ITicketService ticketService)
    {
        _ticketService = ticketService;
    }

    /// <summary>Returns tickets, optionally filtered by status and priority.</summary>
    [HttpGet]
    [ProducesResponseType(typeof(IReadOnlyList<TicketListItemDto>), StatusCodes.Status200OK)]
    public async Task<ActionResult<IReadOnlyList<TicketListItemDto>>> GetTickets(
        [FromQuery] TicketFilterDto filter,
        CancellationToken cancellationToken)
    {
        var tickets = await _ticketService.GetTicketsAsync(filter, cancellationToken);
        return Ok(tickets);
    }

    /// <summary>Returns a single ticket by id.</summary>
    [HttpGet("{id:int}", Name = nameof(GetTicketById))]
    [ProducesResponseType(typeof(TicketDetailDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<TicketDetailDto>> GetTicketById(
        int id,
        CancellationToken cancellationToken)
    {
        var ticket = await _ticketService.GetTicketByIdAsync(id, cancellationToken);
        return Ok(ticket);
    }

    /// <summary>Creates a new ticket. New tickets always start with status Open.</summary>
    [HttpPost]
    [ProducesResponseType(typeof(TicketDetailDto), StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public async Task<ActionResult<TicketDetailDto>> CreateTicket(
        [FromBody] CreateTicketRequest request,
        CancellationToken cancellationToken)
    {
        var created = await _ticketService.CreateTicketAsync(request, cancellationToken);

        return CreatedAtRoute(
            nameof(GetTicketById),
            new { id = created.Id },
            created);
    }

    /// <summary>Updates an existing ticket (primarily its status).</summary>
    [HttpPatch("{id:int}")]
    [ProducesResponseType(typeof(TicketDetailDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<ActionResult<TicketDetailDto>> UpdateTicket(
        int id,
        [FromBody] UpdateTicketRequest request,
        CancellationToken cancellationToken)
    {
        var updated = await _ticketService.UpdateTicketAsync(id, request, cancellationToken);
        return Ok(updated);
    }
}
