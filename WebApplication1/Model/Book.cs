using System.ComponentModel.DataAnnotations;

namespace WebApplication1.Models
{
    public class Book
    {
        public int Id { get; set; }// pk
        public string? Title { get; set; }
        public string? Author { get; set; }
        public string? Category { get; set; }
        public decimal Price { get; set; }
        public int Stock { get; set; }
        // public ICollection<Cart> CartItems { get; set; }
        // public ICollection<OrderDetail> OrderDetails { get; set; }
    }
}