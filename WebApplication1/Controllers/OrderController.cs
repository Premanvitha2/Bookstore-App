using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using WebApplication1.Data;
using WebApplication1.Models;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;
namespace WebApplication1.Controllers
{
    [Route("api/[controller]")]// sets the base URL to controller's endpoints
    [ApiController]
    [Authorize]
    public class OrderController : ControllerBase
    {
        private readonly BookstoreContext _context;// constuctor
        public OrderController(BookstoreContext context)// construcotr with dependency injection
        {
            _context = context;  // assign the c# to SQL server
        }
        [HttpPost("checkout")]
        public async Task<IActionResult> Checkout()
        {
            var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
            if (userId == null)
            {
                return Unauthorized();
            }
            var cartItems = await _context.Cart
                .Include(ci => ci.Book)
                .Where(ci => ci.UserId == userId)
                .ToListAsync();
            if (!cartItems.Any())
            {
                return BadRequest("Cart is empty.");
            }
            var order = new Order
            {
                UserId = userId,
                OrderDate = DateTime.UtcNow,
                OrderDetails = new List<OrderDetail>()
            };
            foreach (var item in cartItems)
            {
                order.OrderDetails.Add(new OrderDetail
                {
                    BookId = item.BookId,
                    Quantity = item.Quantity,
                    Price = item.Book.Price
                });
            }
            _context.Order.Add(order);
            _context.Cart.RemoveRange(cartItems);
            await _context.SaveChangesAsync();
            return Ok(new { Message = "Order placed successfully!", OrderId = order.Id });


        }
        [HttpGet("history")]
        public async Task<IActionResult> GetOrderHistory()
        {
            try
            {
                var userId = User.FindFirstValue(ClaimTypes.NameIdentifier);
                if (userId == null)
                {
                    return Unauthorized();
                }
                var orders = await _context.Order
                    .Where(o => o.UserId == userId)
                    .Include(o => o.OrderDetails)
                    .ThenInclude(od => od.Book)
                    .OrderByDescending(o => o.OrderDate)
                    .ToListAsync();

                return Ok(orders);
            }
            catch (Exception ex)
            {
                Console.WriteLine("❌ Error fetching order history: " + ex.Message);
                return StatusCode(500, new { message = "Server error", detail = ex.Message });
            }
        }

    }
}