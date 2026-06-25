using Aurexillon.Api.BLL.Services;
using Aurexillon.Api.Common.Enums;
using Aurexillon.Api.Common.Exceptions;
using Aurexillon.Api.DAL.Data;
using Aurexillon.Api.DAL.Entities;
using Aurexillon.Api.DAL.Repositories;
using Aurexillon.Api.DTOs.Tickets;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Logging.Abstractions;

namespace Aurexillon.Tests.BLL;

public class TicketServiceTests
{
    private static DbContextOptions<AppDbContext> CreateOptions(string databaseName) =>
        new DbContextOptionsBuilder<AppDbContext>()
            .UseInMemoryDatabase(databaseName)
            .Options;

    private static AppDbContext CreateContext(DbContextOptions<AppDbContext> options) =>
        new(options);

    private static TicketService CreateService(AppDbContext context) =>
        new(new TicketRepository(context), NullLogger<TicketService>.Instance);

    private static CreateTicketRequest ValidCreateRequest() => new()
    {
        Title = "Unable to complete payment",
        Description = "Customer receives an error after submitting the payment form.",
        CustomerName = "Jane Smith",
        CustomerEmail = "jane@example.com",
        Priority = TicketPriority.High
    };

    [Fact]
    public async Task CreateTicket_SetsStatusOpen_AndPersistsTicket()
    {
        var options = CreateOptions(Guid.NewGuid().ToString());

        TicketDetailDto created;
        await using (var context = CreateContext(options))
        {
            var service = CreateService(context);
            created = await service.CreateTicketAsync(ValidCreateRequest());
        }

        Assert.Equal(TicketStatus.Open, created.Status);
        Assert.True(created.Id > 0);
        Assert.NotEqual(default, created.CreatedAt);

        // Verify persistence using a fresh context against the same in-memory store.
        await using (var verifyContext = CreateContext(options))
        {
            var persisted = await verifyContext.Tickets.SingleAsync(t => t.Id == created.Id);

            Assert.Equal(TicketStatus.Open, persisted.Status);
            Assert.Equal("Unable to complete payment", persisted.Title);
        }
    }

    [Fact]
    public async Task PatchTicketStatus_UpdatesStatus_AndPersistsChange()
    {
        var options = CreateOptions(Guid.NewGuid().ToString());

        int ticketId;
        await using (var seedContext = CreateContext(options))
        {
            var ticket = new Ticket
            {
                Title = "Billing page shows wrong amount",
                Description = "Totals are incorrect on the billing page.",
                CustomerName = "John Doe",
                CustomerEmail = "john@example.com",
                Status = TicketStatus.Open,
                Priority = TicketPriority.Medium
            };

            seedContext.Tickets.Add(ticket);
            await seedContext.SaveChangesAsync();
            ticketId = ticket.Id;
        }

        await using (var context = CreateContext(options))
        {
            var service = CreateService(context);
            var request = new UpdateTicketRequest { Status = TicketStatus.InProgress };

            var updated = await service.UpdateTicketAsync(ticketId, request);

            Assert.Equal(TicketStatus.InProgress, updated.Status);
        }

        await using (var verifyContext = CreateContext(options))
        {
            var persisted = await verifyContext.Tickets.SingleAsync(t => t.Id == ticketId);

            Assert.Equal(TicketStatus.InProgress, persisted.Status);
        }
    }

    [Fact]
    public async Task GetTicketById_WhenMissing_ThrowsNotFoundException()
    {
        var options = CreateOptions(Guid.NewGuid().ToString());

        await using var context = CreateContext(options);
        var service = CreateService(context);

        await Assert.ThrowsAsync<NotFoundException>(
            () => service.GetTicketByIdAsync(999));
    }
}
