using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace WebApplication1.Models {
    public class Cart
    {
        [Key]
        public int Id { get; set; }// pk

        [Required]
        public string UserId { get; set; }= string.Empty;

        [Required]
        public int BookId { get; set; }

        [ForeignKey("BookId")]
        public Book? Book { get; set; }

        [Required]
        public int Quantity { get; set; }
    }


      
    
}