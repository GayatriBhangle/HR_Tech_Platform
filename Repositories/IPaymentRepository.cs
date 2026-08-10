using hrms_payment_module.Models;

namespace hrms_payment_module.Repositories;

public interface IPaymentRepository
{
    Task<Payment> SavePayment(Payment payment);

    Task<Payment?> GetPaymentById(int paymentId);

    Task<Payment> UpdatePayment(Payment payment);
}