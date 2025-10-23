using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore.Metadata.Internal;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using WebApplication1.Controllers;
using WebApplication1.Models;

namespace WebApplication1.Controllers
{

    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly IConfiguration _config;
        public AuthController(IConfiguration config) {
            _config = config;
        }
        [HttpPost("login")]// maps Login method to HTTP POST Request at api/auth/login
        public IActionResult Login([FromBody] LoginModel login) {// expects a login model in the request body, converts json to login model object, 
            if (login.Username == "admin" && login.Password == "password") {
                var key = Encoding.UTF8.GetBytes(_config["Jwt:Key"]);// a key is created and used to sign the token
                var tokenHandler = new JwtSecurityTokenHandler();// creating and validaiting JWTs JWT's
               

                var claims = new List<Claim>
                {
                    new Claim(ClaimTypes.NameIdentifier, login.Username),
                    new Claim(ClaimTypes.Name, login.Username),
                    new Claim(ClaimTypes.Role, "Admin")
                };
                var tokenDescriptor = new SecurityTokenDescriptor {
                    Subject = new ClaimsIdentity(claims),
                    Expires = DateTime.UtcNow.AddHours(1),// expiration time set to 1 hour for teh token
                    Issuer = _config["Jwt:Issuer"],
                    Audience = _config["Jwt:Audience"],
                    SigningCredentials = new SigningCredentials(new SymmetricSecurityKey(key), SecurityAlgorithms.HmacSha256Signature)
                };
                var token = tokenHandler.CreateToken(tokenDescriptor);// creates JWT using the token handler and the token descriptor
                var tokenString = tokenHandler.WriteToken(token);//serializes the token to a string format
                return Ok(new { token = tokenString });
            }
            return Unauthorized("Invalid credentials");

        }
    }// Model for login request is a Data tranfer object , expected structure of JSON payload sent in the login request body.
    public class LoginModel {
        public string? Username { get; set; }
        public string? Password { get; set; }
    }
}

