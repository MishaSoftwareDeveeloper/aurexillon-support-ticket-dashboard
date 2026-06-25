using Aurexillon.Api.Common.Enums;
using Aurexillon.Api.DAL.Entities;
using Microsoft.EntityFrameworkCore;

namespace Aurexillon.Api.DAL.Data;

public static class DbInitializer
{
    /// <summary>
    /// Seeds sample tickets when the Tickets table is empty.
    /// Returns <c>true</c> when seed data was inserted, otherwise <c>false</c>.
    /// </summary>
    public static async Task<bool> SeedAsync(AppDbContext context, CancellationToken cancellationToken = default)
    {
        if (await context.Tickets.AnyAsync(cancellationToken))
        {
            return false;
        }

        var now = DateTime.UtcNow;

        var tickets = new[]
        {
            new Ticket
            {
                Title = "Unable to complete payment",
                Description = "The customer receives an error after submitting the payment form.",
                CustomerName = "Jane Smith",
                CustomerEmail = "jane@example.com",
                Status = TicketStatus.Open,
                Priority = TicketPriority.High,
                CreatedAt = now.AddDays(-3),
                UpdatedAt = now.AddDays(-3)
            },
            new Ticket
            {
                Title = "Billing page shows wrong amount",
                Description = "The billing summary displays an incorrect total for annual plans.",
                CustomerName = "Mark Johnson",
                CustomerEmail = "mark@example.com",
                Status = TicketStatus.InProgress,
                Priority = TicketPriority.Medium,
                CreatedAt = now.AddDays(-2),
                UpdatedAt = now.AddDays(-1)
            },
            new Ticket
            {
                Title = "Feature request: export to CSV",
                Description = "Customer would like to export the ticket list to a CSV file.",
                CustomerName = "Emily Davis",
                CustomerEmail = "emily@example.com",
                Status = TicketStatus.Open,
                Priority = TicketPriority.Low,
                CreatedAt = now.AddDays(-1),
                UpdatedAt = now.AddDays(-1)
            },
            new Ticket
            {
                Title = "Login works after cache clear",
                Description = "Login failed intermittently until the browser cache was cleared.",
                CustomerName = "Robert Brown",
                CustomerEmail = "robert@example.com",
                Status = TicketStatus.Resolved,
                Priority = TicketPriority.High,
                CreatedAt = now.AddHours(-6),
                UpdatedAt = now.AddHours(-2)
            }
        };

        await context.Tickets.AddRangeAsync(tickets, cancellationToken);
        await context.SaveChangesAsync(cancellationToken);

        return true;
    }
}
