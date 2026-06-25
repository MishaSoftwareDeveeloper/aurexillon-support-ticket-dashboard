using Aurexillon.Api.DAL.Data;
using Aurexillon.Api.Middleware;
using Microsoft.EntityFrameworkCore;

namespace Aurexillon.Api.Extensions;

/// <summary>
/// Composition root for the HTTP pipeline and database startup
/// (migrations + seed). Keeps <c>Program.cs</c> thin.
/// </summary>
public static class ApplicationBuilderExtensions
{
    public static async Task InitializeDatabaseAsync(this WebApplication app)
    {
        using var scope = app.Services.CreateScope();
        var context = scope.ServiceProvider.GetRequiredService<AppDbContext>();

        await context.Database.MigrateAsync();
        app.Logger.LogInformation("Database migration applied.");

        var seeded = await DbInitializer.SeedAsync(context);
        if (seeded)
        {
            app.Logger.LogInformation("Seed data applied.");
        }
    }

    public static WebApplication ConfigureApiPipeline(this WebApplication app)
    {
        // Exception boundary first so it wraps the entire pipeline.
        app.UseMiddleware<GlobalExceptionMiddleware>();

        if (app.Environment.IsDevelopment())
        {
            app.UseSwagger();
            app.UseSwaggerUI();
        }

        app.UseCors(ServiceCollectionExtensions.FrontendCorsPolicy);

        app.MapControllers();

        return app;
    }
}
