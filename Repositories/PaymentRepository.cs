using hrms_payment_module.Data;
using hrms_payment_module.Models;
using Microsoft.EntityFrameworkCore;

namespace hrms_payment_module.Repositories;

public class PaymentRepository : IPaymentRepository
{
    private readonly PaymentDbContext context;

    public PaymentRepository(PaymentDbContext context)
    {
        this.context = context;
    }

    public async Task<Payment> SavePayment(Payment payment)
    {
        context.Payments.Add(payment);

        await context.SaveChangesAsync();

        return payment;
    }

    public async Task<Payment?> GetPaymentById(int paymentId)
    {
        return await context.Payments
            .FirstOrDefaultAsync(p => p.PaymentId == paymentId);
    }

    public async Task<Payment> UpdatePayment(Payment payment)
    {
        context.Payments.Update(payment);

        await context.SaveChangesAsync();

        return payment;
    }
}