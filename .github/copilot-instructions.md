Project: Bookstore App (ASP.NET Core minimal Web API)

Summary
- This repository is a minimal ASP.NET Core web application (TargetFramework: `net10.0`) using the minimal hosting model.
- Key entrypoint: `WebApplication1/Program.cs` (creates builder, maps routes, calls `app.Run()`).
- Data model examples live in `WebApplication1/Model/` (e.g. `Books.cs`).

What to know for code changes
- Keep changes consistent with the minimal hosting approach in `Program.cs`. Avoid reverting to legacy `Startup` class unless explicitly requested.
- Entity Framework Core is referenced in `WebApplication1.csproj` (`Microsoft.EntityFrameworkCore.*` packages). If you add DbContext, register it in `Program.cs` using `builder.Services.AddDbContext<...>(...)`.
- Use the `WebApplication` routing (`app.MapGet`, `app.MapPost`, etc.) for small endpoints. For controllers, enable them explicitly with `builder.Services.AddControllers(); app.MapControllers();`.

Build / Run / Debug
- Build from solution root (PowerShell):
  - `dotnet build "Bookstore App.sln"`
- Run the web project from its folder (PowerShell):
  - `cd "WebApplication1"; dotnet run --project WebApplication1.csproj`
- Launch settings: `WebApplication1/Properties/launchSettings.json` defines `applicationUrl` and `ASPNETCORE_ENVIRONMENT=Development` for local runs.

Project-specific patterns and conventions
- Namespace and filename expectations: models are expected under `WebApplication1/Model/` with namespace `WebApplication1.Models` (note: fix any typos in existing files like `nmaespace` in `Books.cs`).
- Keep model classes plain POCOs with public getters/setters (example: `Book` in `Model/Books.cs`).
- Prefer minimal API handlers in `Program.cs` for simple routes; move to controllers only when grouping multiple related endpoints.

Integration points
- Database: EF Core SQL Server packages are included; connection strings are not present in `appsettings.json` — if adding database support, add `ConnectionStrings` to `appsettings.json` and use `builder.Configuration.GetConnectionString("DefaultConnection")`.
- External services: none found. If adding third-party services, register them via `builder.Services`.

Files to reference when making changes
- `WebApplication1/Program.cs` — app startup and routing.
- `WebApplication1/WebApplication1.csproj` — target framework and EF Core package versions (currently 9.0.9).
- `WebApplication1/Model/Books.cs` — example model (fix namespace/typos when modifying).
- `WebApplication1/appsettings.json` & `Properties/launchSettings.json` — configuration and local run URLs.

Quick examples
- Register a DbContext in `Program.cs`:
  - `builder.Services.AddDbContext<AppDbContext>(options => options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));`
- Add a minimal GET endpoint returning all books (example sketch):
  - `app.MapGet("/books", async (AppDbContext db) => await db.Books.ToListAsync());`

When editing files
- Preserve the minimal hosting style and `ImplicitUsings` behavior (see `WebApplication1.csproj`).
- Apply small, focused changes; this is a small starter project and large refactors should be proposed first.

If something is unclear
- Ask for clarification on desired architecture changes (e.g. adding controllers vs keeping minimal APIs), database choices, or CI/workflow preferences.

Please review these instructions and tell me any missing details or points you want emphasized.
