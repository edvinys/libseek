using Library.Database;
using Library.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using StackExchange.Redis.Extensions.Core.Configuration;
using StackExchange.Redis.Extensions.System.Text.Json;
using System.Text;
using System.Threading.RateLimiting;

var builder = WebApplication.CreateBuilder(args);
string frontendURL = builder.Configuration["URL:frontend"]
    ?? throw new InvalidOperationException("Could not find frontend url in appsettings.json");

//---- Add database connection
builder.Services.AddDbContext<LibraryContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));


// https://github.com/imperugo/StackExchange.Redis.Extensions/blob/master/doc/asp.net-core/README.md
// Configure Redis
builder.Services.AddStackExchangeRedisExtensions<SystemTextJsonSerializer>(new RedisConfiguration()
{
    ConnectionString = builder.Configuration["ConnectionStrings:Redis"]
        ?? throw new InvalidOperationException("Could not get Redis connection string"),
    ClientName = "libseek",
    Name = "libseek",
    Database = 2
});

builder.Services.AddHealthChecks()
   .AddRedisExtensionsHealthCheck();

//---- Allow frontend to access
builder.Services.AddCors(options =>
{
    options.AddPolicy("Frontend", policy =>
        policy.WithOrigins(frontendURL)
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials());
});

//---- Add services to the container.
builder.Services.AddControllers();

//---- Add custom services
// Use scoped since they touch the database.
builder.Services.AddScoped<IEmailService, SmtpEmailService>();
builder.Services.AddScoped<IAuthService, AuthService>();

//---- Configure swagger, accept JWT Auth
builder.Services.AddSwaggerGen(options =>
{
    options.AddSecurityDefinition("Bearer", new OpenApiSecurityScheme()
    {
        Name = "Authorization",
        In = ParameterLocation.Header,
        Type = SecuritySchemeType.Http,
        Scheme = "Bearer"
    });
    options.AddSecurityRequirement(new OpenApiSecurityRequirement
    {
        {
            new OpenApiSecurityScheme
            {
                Reference = new OpenApiReference
                {
                    Type = ReferenceType.SecurityScheme,
                    Id = "Bearer"
                }
            },
            Array.Empty<string>()
        }
    });

});

//---- Add authentication
string? jwtKey = builder.Configuration["JWTConfig:Key"]
    ?? throw new Exception("JWT key was not found");

builder.Services
  .AddAuthentication(option =>
{
    option.DefaultAuthenticateScheme = JwtBearerDefaults.AuthenticationScheme;
    option.DefaultChallengeScheme = JwtBearerDefaults.AuthenticationScheme;
    option.DefaultScheme = JwtBearerDefaults.AuthenticationScheme;
}).AddJwtBearer(option =>
{
    option.RequireHttpsMetadata = true;
    option.SaveToken = true;
    option.TokenValidationParameters = new Microsoft.IdentityModel.Tokens.TokenValidationParameters
    {
        ValidIssuer = builder.Configuration["JWTConfig:Issuer"],
        ValidAudience = builder.Configuration["JWTConfig:Audience"],
        IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey)),
        ValidateAudience = true,
        ValidateIssuer = true,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true
    };
    option.Events = new JwtBearerEvents
    {
        OnMessageReceived = context =>
        {
            context.Token = context.Request.Cookies["sid"];
            return Task.CompletedTask;
        },

        OnAuthenticationFailed = context =>
        {
            Console.WriteLine($"{context.Exception.Message}");
            return Task.CompletedTask;
        }
    };
});
builder.Services.AddAuthorizationBuilder()
    .AddPolicy("AdminOnly", policy => policy.RequireRole("admin"))
    .AddPolicy("UserOnly", policy => policy.RequireRole("user"));

//---- Add rate limiting

builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;

    // GLOBAL RATE LIMITER
    options.GlobalLimiter = PartitionedRateLimiter.Create<HttpContext, string>(httpContext =>
    {
        string clientId = httpContext.Connection.RemoteIpAddress?.ToString()
            ?? "unknown";

        return RateLimitPartition.GetTokenBucketLimiter(clientId, factory: _ => new TokenBucketRateLimiterOptions
        {
            TokenLimit = 10, // allow only 100 tokens in bucket
            TokensPerPeriod = 50, // restore half after replenishment
            ReplenishmentPeriod = TimeSpan.FromMinutes(1) // restore after a minute 
        });
    });
    options.AddTokenBucketLimiter("fixed", config =>
    {
        config.TokenLimit = 100; // allow only 100 tokens in bucket
        config.TokensPerPeriod = 50; // restore half after replenishment
        config.ReplenishmentPeriod = TimeSpan.FromMinutes(1); // restore after a minute
    });
});

//---- Build
var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseCors("Frontend");
app.UseAuthentication();
app.UseAuthorization();

app.UseRateLimiter();
app.MapControllers();

app.Run();
