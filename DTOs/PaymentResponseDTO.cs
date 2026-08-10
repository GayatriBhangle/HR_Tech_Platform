using hrms_payment_module.Enums;

namespace hrms_payment_module.DTOs;

public class PaymentResponseDTO
{
    public long PaymentId { get; set; }

    public string? Message { get; set; } = string.Empty;

    public PaymentStatus Status { get; set; }

    public string? OrderId { get; set; } = string.Empty;
}