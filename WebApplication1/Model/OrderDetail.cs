using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace WebApplication1.Models{
    public class OrderDetail
    {
        [Key]
        public int Id { get; set; }// pk
        [ForeignKey("OrderId")]
        public int OrderId { get; set; }
        public Order? Order { get; set; }

        [ForeignKey("BookId")]
        public int BookId { get; set; }
        public Book? Book { get; set; }

        [Required]
        public int Quantity { get; set; } = 0;
       
        
        [Required]
        public decimal Price { get; set; } = 0; // Price at the time

    }
}