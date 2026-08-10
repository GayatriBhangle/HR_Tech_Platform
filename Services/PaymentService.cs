using hrms_payment_module.Configuration;
using hrms_payment_module.DTOs;
using hrms_payment_module.Enums;
using hrms_payment_module.Repositories;
using Microsoft.Extensions.Options;
using Razorpay.Api;
using System.Security.Cryptography;
using System.Text;

// Alias for your Payment entity
using PaymentEntity = hrms_payment_module.Models.Payment;

namespace hrms_payment_module.Services;

public class PaymentService : IPaymentService
{
    private readonly IPaymentRepository repository;
    private readonly RazorpaySettings razorpaySettings;

    public PaymentService(
        IPaymentRepository repository,
        IOptions<RazorpaySettings> options)
    {
        this.repository = repository;
        razorpaySettings = options.Value;
    }

    public async Task<PaymentResponseDTO> MakePayment(PaymentRequestDTO request)
    {
        // Step 1: Create Razorpay Client
        RazorpayClient client = new RazorpayClient(
            razorpaySettings.Key,
            razorpaySettings.Secret);

        // Step 2: Create Razorpay Order
        Dictionary<string, object> options =
            new Dictionary<string, object>();

        options.Add("amount",
            Convert.ToInt32(request.Amount * 100));

        options.Add("currency", "INR");

        options.Add("receipt",
            request.PayrollId.ToString());

        Order order = client.Order.Create(options);

        // Step 3: Create Payment Entity
        PaymentEntity payment = new PaymentEntity
        {
            PayrollId = request.PayrollId,
            EmployeeId = request.EmployeeId,
            Amount = request.Amount,
            Status = PaymentStatus.PENDING,
            PaymentDate = DateTime.Now,
            RazorpayOrderId = order["id"].ToString()
        };

        // Step 4: Save Payment
        PaymentEntity saved =
            await repository.SavePayment(payment);

        // Step 5: Return Response
        return new PaymentResponseDTO
        {
            PaymentId = saved.PaymentId,
            Message = "Payroll payment initiated successfully.",
            Status = saved.Status,
            OrderId = saved.RazorpayOrderId
        };
    }

    public async Task<PaymentResponseDTO> VerifyPayment(PaymentVerifyRequestDTO request)
    {
        var payment = await repository.GetPaymentById(request.PaymentId);

        if (payment == null)
            throw new Exception("Payment not found.");

        string payload = request.RazorpayOrderId + "|" + request.RazorpayPaymentId;

        using var hmac = new HMACSHA256(
            Encoding.UTF8.GetBytes(razorpaySettings.Secret));

        var hash = hmac.ComputeHash(Encoding.UTF8.GetBytes(payload));

        string generatedSignature = BitConverter
            .ToString(hash)
            .Replace("-", "")
            .ToLower();

        if (generatedSignature != request.RazorpaySignature)
        {
            payment.Status = PaymentStatus.FAILED;

            await repository.UpdatePayment(payment);

            throw new Exception("Invalid Razorpay Signature.");
        }

        payment.Status = PaymentStatus.SUCCESS;
        payment.RazorpayPaymentId = request.RazorpayPaymentId;
        payment.PaymentDate = DateTime.Now;

        await repository.UpdatePayment(payment);

        return new PaymentResponseDTO
        {
            PaymentId = payment.PaymentId,
            Message = "Payment verified successfully.",
            Status = payment.Status,
            OrderId = payment.RazorpayOrderId!
        };
    }
}