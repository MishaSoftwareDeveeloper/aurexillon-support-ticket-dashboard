using Aurexillon.Api.Extensions;
using Aurexillon.Api.Logging;

var builder = WebApplication.CreateBuilder(args);

builder.Logging.AddAurexillonLog4Net();
builder.Services.AddApiServices(builder.Configuration);

var app = builder.Build();

app.Logger.LogInformation("Aurexillon API starting up.");

await app.InitializeDatabaseAsync();

app.ConfigureApiPipeline();

app.Run();
