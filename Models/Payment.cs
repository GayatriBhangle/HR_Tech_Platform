using System.ComponentModel.DataAnnotations;
using hrms_payment_module.Enums;

namespace hrms_payment_module.Models;

public class Payment
{
    [Key]
    public long PaymentId { get; set; }

    public long PayrollId { get; set; }

    public long EmployeeId { get; set; }

    public decimal Amount { get; set; }

    // Razorpay Order ID (order_xxxxx)
    public string? RazorpayOrderId { get; set; }

    // Razorpay Payment ID (pay_xxxxx)
    public string? RazorpayPaymentId { get; set; }

    public PaymentStatus Status { get; set; } = PaymentStatus.PENDING;

    public DateTime? PaymentDate { get; set; }
}