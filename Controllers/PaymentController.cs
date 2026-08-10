using Microsoft.AspNetCore.Mvc;
using hrms_payment_module.DTOs;
using hrms_payment_module.Services;

namespace hrms_payment_module.Controllers;

[ApiController]
[Route("api/payment")]
public class PaymentController : ControllerBase
{
    private readonly IPaymentService service;

    public PaymentController(IPaymentService service)
    {
        this.service = service;
    }

    [HttpPost]
    public async Task<IActionResult> MakePayment(PaymentRequestDTO request)
    {
        var response = await service.MakePayment(request);

        return Ok(response);
    }

    [HttpPost("verify")]
    public async Task<IActionResult> VerifyPayment(
    PaymentVerifyRequestDTO request)
    {
        var response = await service.VerifyPayment(request);

        return Ok(response);
    }
}