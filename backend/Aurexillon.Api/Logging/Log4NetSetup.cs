namespace Aurexillon.Api.Logging;

/// <summary>
/// Wires log4net into the ASP.NET Core logging pipeline using <c>log4net.config</c>.
/// </summary>
public static class Log4NetSetup
{
    private const string Log4NetConfigFile = "log4net.config";

    public static ILoggingBuilder AddAurexillonLog4Net(this ILoggingBuilder loggingBuilder)
    {
        loggingBuilder.ClearProviders();
        loggingBuilder.AddLog4Net(Log4NetConfigFile);
        return loggingBuilder;
    }
}
