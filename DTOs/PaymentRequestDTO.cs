namespace hrms_payment_module.DTOs;

public class PaymentRequestDTO
{
    public long PayrollId { get; set; }

    public long EmployeeId { get; set; }

    public decimal Amount { get; set; }
}