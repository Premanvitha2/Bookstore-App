//This Program.cs file is the entry point for an ASP.NET Core web API. 
//It configures and builds the application's services and request processing pipeline. 
//This code sets up essential components like the database connection, API documentation, 
//CORS for a frontend, and JWT authentication to secure the API.


using WebApplication1.Data;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using Microsoft.AspNetCore.Diagnostics;

var builder = WebApplication.CreateBuilder(args);
// builder.Services: registers all necessary services for the application making them available through dependency injection

builder.Services.AddControllers().AddJsonOptions(options =>
{
    options.JsonSerializerOptions.ReferenceHandler = System.Text.Json.Serialization.ReferenceHandler.IgnoreCycles;
});
// adds support for controllers to handle HTTP requests
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(); // Auto API docs

// ✅ CORS (React frontend at port 3000) Cross Origin Resource Sharing, allows web application from one origin to access REsources from a different origin.
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactApp",
        policy =>
            policy.WithOrigins("http://localhost:3000")
                  .AllowAnyHeader()
                  .AllowAnyMethod());
       
});

// ✅ Database Context config EFC to connect to SQL Server db.
builder.Services.AddDbContext<BookstoreContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));


builder.Services.AddAuthentication("Bearer")
.AddJwtBearer(options =>
{
    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = true,
        ValidateAudience = true,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,
        ValidIssuer = builder.Configuration["Jwt:Issuer"],
        ValidAudience = builder.Configuration["Jwt:Audience"],
        IssuerSigningKey = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(builder.Configuration["Jwt:Key"]))
    };
});


builder.Services.AddAuthorization();

// ----------------- Build App -----------------
var app = builder.Build();

// ----------------- Middleware -----------------
if (app.Environment.IsDevelopment())// block adds middleware that's useful only during dev such as detailed error pages and Swagger UI for API documentation
{
    app.UseDeveloperExceptionPage();
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseCors("AllowReactApp");

app.UseRouting();

// Order is important ⚡
app.UseAuthentication();
app.UseAuthorization();

app.MapControllers();
app.MapFallbackToFile("index.html"); 



app.UseExceptionHandler("/error");
app.Map("/error", (HttpContext httpContext) =>
{
    var feature = httpContext.Features.Get<IExceptionHandlerFeature>();
    var problem = Results.Problem(
        title: "Unexpected error",
        detail: feature?.Error.Message,
        statusCode: StatusCodes.Status500InternalServerError
        );
    return problem;
});
app.Run();



