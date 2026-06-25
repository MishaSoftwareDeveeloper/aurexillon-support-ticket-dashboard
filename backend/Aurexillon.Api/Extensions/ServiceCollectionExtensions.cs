using System.Text.Json;
using System.Text.Json.Serialization;
using Aurexillon.Api.BLL.Interfaces;
using Aurexillon.Api.BLL.Services;
using Aurexillon.Api.DAL.Data;
using Aurexillon.Api.DAL.Repositories;
using Aurexillon.Api.Validators;
using FluentValidation;
using FluentValidation.AspNetCore;
using Microsoft.EntityFrameworkCore;
using Microsoft.OpenApi;

namespace Aurexillon.Api.Extensions;

/// <summary>
/// Composition root for service registration: persistence, application services,
/// validation, JSON serialization, Swagger and CORS.
/// </summary>
public static class ServiceCollectionExtensions
{
    public const string FrontendCorsPolicy = "FrontendCorsPolicy";

    private const string FrontendOrigin = "http://localhost:5173";
    private const string DefaultConnectionString = "Data Source=tickets.db";

    public static IServiceCollection AddApiServices(this IServiceCollection services, IConfiguration configuration)
    {
        services.AddPersistence(configuration);
        services.AddApplicationServices();
        services.AddApiControllers();
        services.AddRequestValidation();
        services.AddCorsPolicy();
        services.AddSwaggerDocumentation();

        return services;
    }

    private static IServiceCollection AddPersistence(this IServiceCollection services, IConfiguration configuration)
    {
        var connectionString = configuration.GetConnectionString("DefaultConnection")
            ?? DefaultConnectionString;

        services.AddDbContext<AppDbContext>(options => options.UseSqlite(connectionString));

        services.AddScoped<ITicketRepository, TicketRepository>();

        return services;
    }

    private static IServiceCollection AddApplicationServices(this IServiceCollection services)
    {
        services.AddScoped<ITicketService, TicketService>();
        return services;
    }

    private static IServiceCollection AddApiControllers(this IServiceCollection services)
    {
        services
            .AddControllers()
            .AddJsonOptions(options =>
            {
                // Serialize enums as camelCase strings (open, inProgress, high)
                // and reject numeric enum values on input.
                options.JsonSerializerOptions.Converters.Add(
                    new JsonStringEnumConverter(JsonNamingPolicy.CamelCase, allowIntegerValues: false));
            });

        return services;
    }

    private static IServiceCollection AddRequestValidation(this IServiceCollection services)
    {
        services.AddValidatorsFromAssemblyContaining<CreateTicketValidator>();
        services.AddFluentValidationAutoValidation();

        return services;
    }

    private static IServiceCollection AddCorsPolicy(this IServiceCollection services)
    {
        services.AddCors(options =>
        {
            options.AddPolicy(FrontendCorsPolicy, policy =>
                policy.WithOrigins(FrontendOrigin)
                    .AllowAnyHeader()
                    .AllowAnyMethod());
        });

        return services;
    }

    private static IServiceCollection AddSwaggerDocumentation(this IServiceCollection services)
    {
        services.AddEndpointsApiExplorer();
        services.AddSwaggerGen(options =>
        {
            options.SwaggerDoc("v1", new OpenApiInfo
            {
                Title = "Aurexillon Support Ticket API",
                Version = "v1"
            });
        });

        return services;
    }
}
