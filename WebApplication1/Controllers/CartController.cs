using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebApplication1.Data;
using WebApplication1.Models;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;
// using WebApplication1.DTOs;
using System.Linq.Expressions;

namespace WebApplication1.Controllers
{
    [Route("api/[controller]")]// sets the base URL to controller's endpoints
    [ApiController]
    [Authorize]
    public class CartController : ControllerBase
    {
        private readonly BookstoreContext _context;// constuctor
        public CartController(BookstoreContext context)// construcotr with dependency injection
        {
            _context = context;  // assign the c# to SQL server
        }
        [HttpPost("add")]
        public async Task<IActionResult> AddToCart([FromBody] AddToCart cart)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier); // Get the user ID from the JWT token
            if (userId == null)
            {
                return Unauthorized();
            }
           
            if (cart == null || cart.BookId <= 0 || cart.Quantity <= 0)
                return BadRequest("Invalid book or quantity.");
           
            var existingItem = await _context.Cart
                .FirstOrDefaultAsync(c => c.UserId == userId && c.BookId == cart.BookId);

            if (existingItem != null)
            {
                existingItem.Quantity += cart.Quantity; // Increment quantity
            }
            else
            {
                
                var cartItem = new Cart
                {
                    UserId = userId,
                    BookId = cart.BookId,
                    Quantity = cart.Quantity
                };
                _context.Cart.Add(cartItem);
            }

            await _context.SaveChangesAsync();
            return Ok(new { message = "Item added to cart successfully" });
     }
   

        [HttpGet]
        public async Task<IActionResult> GetCartItems()
        {
            try
            {
                var userId = User.FindFirstValue(ClaimTypes.NameIdentifier); // Get the user ID from the JWT token
                if (userId == null)
                {
                    return Unauthorized();
                }
                var cartItems = await _context.Cart
                    .Include(c => c.Book)
                    .Where(c => c.UserId == userId)
                    .ToListAsync();

                return Ok(cartItems);
            }
            catch (Exception ex)
            {
                Console.WriteLine("❌ Error fetching cart items:"+ ex.Message);
                return StatusCode(500, new { message = "Internal server error", detail = ex.Message });

            }
        }
        

        [HttpDelete("{id}")]
        public async Task<IActionResult> RemoveFromCart(int id)
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier); // Get the user ID from the JWT token
            if (userId == null)
                return Unauthorized();

            var item = await _context.Cart
                .FirstOrDefaultAsync(c => c.Id == id && c.UserId == userId);

            if (item == null)
                return NotFound(new { message = "Item not found in your cart." });

            _context.Cart.Remove(item);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Item removed from cart successfully" });
        }
    }
   
}