using hrms_payment_module.DTOs;

namespace hrms_payment_module.Services;

public interface IPaymentService
{
    Task<PaymentResponseDTO> MakePayment(PaymentRequestDTO request);

    Task<PaymentResponseDTO> VerifyPayment(PaymentVerifyRequestDTO request);
}