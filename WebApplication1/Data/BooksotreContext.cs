using Microsoft.EntityFrameworkCore;
using WebApplication1.Models;


namespace WebApplication1.Data
{
    public class BookstoreContext : DbContext    //Inheritance
    {
        public BookstoreContext(DbContextOptions<BookstoreContext> options) : base(options)   //constructor class
        {
        }

        public DbSet<Book> Books { get; set; }
        public DbSet<Cart> Cart { get; set; }
        public DbSet<Order> Order { get; set; }
        public DbSet<OrderDetail> OrderDetails { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Book>().HasIndex(b => b.Title);
            modelBuilder.Entity<Book>().HasIndex(b => b.Author);
            modelBuilder.Entity<Book>().HasIndex(b => b.Category);
            base.OnModelCreating(modelBuilder);
            modelBuilder.Entity<Cart>().ToTable("Carts");
        }
    }
}