using Microsoft.EntityFrameworkCore;
using hrms_payment_module.Models;

namespace hrms_payment_module.Data;

public class PaymentDbContext : DbContext
{
    public PaymentDbContext(DbContextOptions<PaymentDbContext> options)
        : base(options)
    {
    }

    public DbSet<Payment> Payments { get; set; }
}